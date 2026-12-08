import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { db, orderRepo } from '@akarasa/db';
import { getTier, getAddOn, formatRupiah } from '@akarasa/config';
import { createOrderTransaction } from '@/lib/midtrans';
import { analytics, EVENTS } from '@/lib/analytics';
import { checkRateLimit, checkoutLimiter } from '@/lib/ratelimit';
import { auth } from '@/lib/auth';
import type { ApiResponse, TierCode } from '@akarasa/types';

const CHECKOUT_SCHEMA = z.object({
  tierCode: z.enum(['essential', 'premium', 'royal']),
  addOnSlugs: z.array(z.string()).default([]),
  templateSlug: z.string().min(1),
  invitationSlug: z.string().min(3).max(80).optional(),
  promoCode: z.string().optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<{ orderId: string; snapUrl: string }>>> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ success: false, error: 'Login required' }, { status: 401 });
  }

  // Rate limit
  const rl = await checkRateLimit(checkoutLimiter, session.user.id!);
  if (!rl.success) {
    return NextResponse.json(
      { success: false, error: 'Too many checkout attempts. Coba lagi nanti.' },
      { status: 429 },
    );
  }

  // Parse
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = CHECKOUT_SCHEMA.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Validasi gagal', message: parsed.error.issues[0]?.message },
      { status: 400 },
    );
  }
  const data = parsed.data;

  // Validate tier
  const tier = getTier(data.tierCode as TierCode);
  if (!tier) {
    return NextResponse.json({ success: false, error: 'Invalid tier' }, { status: 400 });
  }

  // Validate template exists & available for tier
  const template = await db.template.findUnique({ where: { slug: data.templateSlug } });
  if (!template || !template.isPublished) {
    return NextResponse.json({ success: false, error: 'Template not found' }, { status: 404 });
  }
  if (!template.tierAvailable.includes(tier.code.toUpperCase() as never)) {
    return NextResponse.json({ success: false, error: 'Template not available for this tier' }, { status: 400 });
  }

  // Validate add-ons
  const addOns = data.addOnSlugs.map((slug) => getAddOn(slug)).filter(Boolean);
  if (addOns.length !== data.addOnSlugs.length) {
    return NextResponse.json({ success: false, error: 'Invalid add-on slug' }, { status: 400 });
  }

  // Calculate totals
  const basePrice = tier.activePrice ?? tier.price;
  const addOnsTotal = addOns.reduce((sum, a) => sum + (a?.price ?? 0), 0);
  const totalAmount = basePrice + addOnsTotal;

  // Create order
  const order = await orderRepo.create({
    user: { connect: { id: session.user.id } },
    tier: { connect: { code: tier.code.toUpperCase() as never } },
    basePrice,
    addOnsTotal,
    totalAmount,
    status: 'PENDING',
    addOns: addOns.length
      ? { create: addOns.map((a) => ({ addOn: { connect: { id: a!.id } }, price: a!.price })) }
      : undefined,
  });

  // Create Midtrans Snap transaction
  try {
    const snap = await createOrderTransaction(
      order.id,
      session.user.id!,
      { code: tier.code, name: tier.name, price: basePrice },
      addOns.map((a) => ({ slug: a!.slug, name: a!.name, price: a!.price })),
      { email: session.user.email!, name: session.user.name ?? undefined },
    );

    // Track analytics
    analytics.track(EVENTS.clickCheckout, {
      orderId: order.id,
      tier: tier.code,
      templateSlug: data.templateSlug,
      totalAmount,
      addOnsCount: addOns.length,
    }, session.user.id!);

    return NextResponse.json({
      success: true,
      data: { orderId: order.id, snapUrl: snap.redirect_url },
    });
  } catch (err) {
    // Mark order as failed
    await orderRepo.updateStatus(order.id, 'FAILED');
    return NextResponse.json(
      { success: false, error: 'Failed to create payment', message: (err as Error).message },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ success: false, error: 'Login required' }, { status: 401 });
  }

  const orders = await orderRepo.findByUserId(session.user.id!);
  return NextResponse.json({
    success: true,
    data: orders.map((o) => ({
      id: o.id,
      tier: o.tierCode,
      totalAmount: o.totalAmount,
      status: o.status,
      createdAt: o.createdAt.toISOString(),
      paidAt: o.paidAt?.toISOString(),
    })),
  });
}
