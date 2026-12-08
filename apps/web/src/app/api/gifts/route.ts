import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { db } from '@akarasa/db';
import { auth } from '@/lib/auth';
import type { ApiResponse, GiftItem } from '@akarasa/types';

const GIFT_SCHEMA = z.object({
  invitationId: z.string().cuid(),
  items: z.array(
    z.union([
      z.object({
        type: z.literal('bank-transfer'),
        label: z.string(),
        accountNumber: z.string(),
        accountName: z.string(),
        bankName: z.string(),
        bankLogo: z.string().optional(),
      }),
      z.object({
        type: z.literal('physical'),
        label: z.string().optional(),
        recipientName: z.string(),
        phoneNumber: z.string().optional(),
        address: z.string(),
        city: z.string().optional(),
        postalCode: z.string().optional(),
      }),
      z.object({
        type: z.literal('ewallet'),
        label: z.string().optional(),
        walletType: z.enum(['GoPay', 'OVO', 'DANA', 'ShopeePay', 'LinkAja']),
        number: z.string(),
        eWalletQR: z.string().optional(),
      }),
      z.object({
        type: z.literal('registry'),
        label: z.string(),
        url: z.string().url(),
      }),
    ]),
  ),
});

export async function PUT(request: NextRequest): Promise<NextResponse<ApiResponse<{ count: number }>>> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ success: false, error: 'Login required' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const parsed = GIFT_SCHEMA.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Validasi gagal', message: parsed.error.issues[0]?.message },
      { status: 400 },
    );
  }
  const { invitationId, items } = parsed.data;

  // Verify ownership
  const invitation = await db.invitation.findUnique({
    where: { id: invitationId },
    select: { userId: true },
  });
  if (!invitation || invitation.userId !== session.user.id) {
    return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
  }

  // Replace all gifts (delete + recreate)
  await db.gift.deleteMany({ where: { invitationId } });
  await db.gift.createMany({
    data: items.map((item, idx) => ({
      invitationId,
      type: item.type.toUpperCase().replace('-', '_') as 'BANK_TRANSFER' | 'PHYSICAL' | 'REGISTRY' | 'EWALLET',
      label: ('label' in item && item.label) ? item.label : item.type,
      accountNumber: 'accountNumber' in item ? item.accountNumber : null,
      accountName: 'accountName' in item ? item.accountName : null,
      bankLogo: ('bankLogo' in item && item.bankLogo) ? item.bankLogo : null,
      eWalletType: 'walletType' in item ? item.walletType : null,
      eWalletNumber: 'number' in item ? item.number : null,
      eWalletQR: 'eWalletQR' in item ? item.eWalletQR : null,
      recipientName: 'recipientName' in item ? item.recipientName : null,
      phoneNumber: 'phoneNumber' in item ? item.phoneNumber : null,
      address: 'address' in item ? item.address : null,
      city: 'city' in item ? item.city : null,
      postalCode: 'postalCode' in item ? item.postalCode : null,
      sortOrder: idx,
    })),
  });

  return NextResponse.json({ success: true, data: { count: items.length } });
}
