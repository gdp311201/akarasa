import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { db, guestRepo } from '@akarasa/db';
import { auth } from '@/lib/auth';
import type { ApiResponse } from '@akarasa/types';

const GUEST_SCHEMA = z.object({
  invitationId: z.string().cuid(),
  name: z.string().min(1).max(100),
  nickname: z.string().max(50).optional(),
  email: z.string().email().optional(),
  phone: z.string().max(20).optional(),
  groupLabel: z.string().max(50).optional(),
  maxPax: z.number().int().min(1).max(10).default(2),
  sessionLabel: z.string().max(50).optional(),
});

const BULK_SCHEMA = z.array(GUEST_SCHEMA).min(1).max(1000);

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<{ count: number }>>> {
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

  // Support both single + bulk
  const parsed = Array.isArray(body) ? BULK_SCHEMA.safeParse(body) : BULK_SCHEMA.safeParse([body]);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: 'Validasi gagal', message: parsed.error.issues[0]?.message },
      { status: 400 },
    );
  }

  // Verify ownership
  const invitationId = parsed.data[0]!.invitationId;
  const invitation = await db.invitation.findUnique({
    where: { id: invitationId },
    select: { userId: true },
  });
  if (!invitation || invitation.userId !== session.user.id) {
    return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
  }

  // Bulk create
  const result = await guestRepo.createMany(
    parsed.data.map((g) => ({
      name: g.name,
      nickname: g.nickname,
      email: g.email,
      phone: g.phone,
      groupLabel: g.groupLabel,
      maxPax: g.maxPax,
      sessionLabel: g.sessionLabel,
      invitationId: g.invitationId,
    })),
  );

  return NextResponse.json({ success: true, data: { count: result.count } }, { status: 201 });
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ success: false, error: 'Login required' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const invitationId = searchParams.get('invitationId');
  if (!invitationId) {
    return NextResponse.json({ success: false, error: 'invitationId required' }, { status: 400 });
  }

  // Verify ownership
  const invitation = await db.invitation.findUnique({
    where: { id: invitationId },
    select: { userId: true },
  });
  if (!invitation || invitation.userId !== session.user.id) {
    return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
  }

  const guests = await guestRepo.findByInvitation(invitationId);
  return NextResponse.json({ success: true, data: guests });
}
