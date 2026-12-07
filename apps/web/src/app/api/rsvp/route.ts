import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { db, rsvpRepo, analyticsRepo, guestRepo } from '@akarasa/db';
import { analytics, EVENTS } from '@/lib/analytics';
import { checkRateLimit, rsvpLimiter } from '@/lib/ratelimit';
import type { ApiResponse, RSVP } from '@akarasa/types';

const RSVP_SCHEMA = z.object({
  invitationId: z.string().cuid(),
  guestName: z.string().min(1).max(100),
  message: z.string().min(1).max(2000),
  attendance: z.enum(['ATTENDING', 'NOT_ATTENDING', 'MAYBE']),
  paxCount: z.number().int().min(1).max(10).default(1),
  email: z.string().email().optional(),
  phone: z.string().max(20).optional(),
  accommodation: z.boolean().optional(),
  allergies: z.string().max(200).optional(),
  sessionLabel: z.string().max(50).optional(),
  guestToken: z.string().optional(),
});

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<{ id: string }>>> {
  // Rate limit
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const rl = await checkRateLimit(rsvpLimiter, ip);
  if (!rl.success) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Coba lagi dalam beberapa menit.' },
      { status: 429 },
    );
  }

  // Parse + validate
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = RSVP_SCHEMA.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Validasi gagal', message: parsed.error.issues[0]?.message },
      { status: 400 },
    );
  }
  const data = parsed.data;

  // Check invitation exists
  const invitation = await db.invitation.findUnique({
    where: { id: data.invitationId },
    select: { id: true, rsvpEnabled: true, rsvpDeadline: true },
  });
  if (!invitation) {
    return NextResponse.json({ success: false, error: 'Invitation not found' }, { status: 404 });
  }
  if (!invitation.rsvpEnabled) {
    return NextResponse.json({ success: false, error: 'RSVP disabled for this invitation' }, { status: 403 });
  }
  if (invitation.rsvpDeadline && new Date() > invitation.rsvpDeadline) {
    return NextResponse.json({ success: false, error: 'RSVP deadline passed' }, { status: 403 });
  }

  // Optional: link to guest via token
  let guestId: string | undefined;
  if (data.guestToken) {
    const guest = await guestRepo.findByToken(data.guestToken);
    if (guest && guest.invitationId === data.invitationId) {
      guestId = guest.id;
    }
  }

  // Insert RSVP
  const rsvp: RSVP = await rsvpRepo.create({
    guestName: data.guestName,
    message: data.message,
    attendance: data.attendance,
    paxCount: data.paxCount,
    email: data.email,
    phone: data.phone,
    accommodation: data.accommodation,
    allergies: data.allergies,
    sessionLabel: data.sessionLabel,
    ipAddress: ip,
    userAgent: request.headers.get('user-agent') ?? undefined,
    invitation: { connect: { id: data.invitationId } },
    ...(guestId ? { guest: { connect: { id: guestId } } } : {}),
  });

  // Update analytics counters
  if (data.attendance === 'ATTENDING') {
    await db.invitationAnalytics.upsert({
      where: { invitationId: data.invitationId },
      create: { invitationId: data.invitationId, rsvpYesCount: { increment: 1 }, totalPax: { increment: data.paxCount } },
      update: { rsvpYesCount: { increment: 1 }, totalPax: { increment: data.paxCount } },
    });
  } else if (data.attendance === 'NOT_ATTENDING') {
    await analyticsRepo.trackEvent(data.invitationId, 'gift'); // reuse trackEvent pattern
    await db.invitationAnalytics.upsert({
      where: { invitationId: data.invitationId },
      create: { invitationId: data.invitationId, rsvpNoCount: { increment: 1 } },
      update: { rsvpNoCount: { increment: 1 } },
    });
  }

  // Track analytics
  analytics.track(EVENTS.rsvpSubmitted, {
    invitationId: data.invitationId,
    attendance: data.attendance,
    paxCount: data.paxCount,
    isPersonalized: !!guestId,
  });

  return NextResponse.json({ success: true, data: { id: rsvp.id } }, { status: 201 });
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  const invitationId = searchParams.get('invitationId');
  const limit = Math.min(Number(searchParams.get('limit') ?? 50), 100);

  if (!invitationId) {
    return NextResponse.json({ success: false, error: 'invitationId required' }, { status: 400 });
  }

  const wishes = await rsvpRepo.findByInvitation(invitationId, {
    onlyPublic: true,
    limit,
  });

  return NextResponse.json({
    success: true,
    data: wishes.map((w) => ({
      id: w.id,
      guestName: w.guestName,
      message: w.message,
      attendance: w.attendance,
      createdAt: w.createdAt.toISOString(),
    })),
  });
}
