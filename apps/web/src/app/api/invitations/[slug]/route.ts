import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@akarasa/db';
import type { ApiResponse } from '@akarasa/types';

/**
 * GET /api/invitations/[slug] — fetch invitation by slug for public view.
 * Used by /i/[slug] page (SSR) + analytics tracking.
 *
 * Returns: invitation data + template + tier + gifts + analytics.
 * Filters: status=PUBLISHED, not expired.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
): Promise<NextResponse<ApiResponse<unknown>>> {
  const { slug } = await params;

  const invitation = await db.invitation.findUnique({
    where: { slug },
    include: {
      couple: true,
      template: true,
      tier: true,
      gifts: { where: { isHidden: false }, orderBy: { sortOrder: 'asc' } },
      analytics: true,
    },
  });

  if (!invitation || invitation.status !== 'PUBLISHED') {
    return NextResponse.json(
      { success: false, error: 'Undangan tidak ditemukan atau belum dipublikasi' },
      { status: 404 },
    );
  }

  if (invitation.expiresAt && new Date() > invitation.expiresAt) {
    return NextResponse.json(
      { success: false, error: 'Undangan sudah berakhir' },
      { status: 410 },
    );
  }

  // Increment view count (fire-and-forget)
  const ip = _request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown';
  const isUnique = !_request.headers.get('cookie')?.includes('akarasa-viewed');
  void db.invitationAnalytics.upsert({
    where: { invitationId: invitation.id },
    create: {
      invitationId: invitation.id,
      totalViews: { increment: 1 },
      uniqueViews: { increment: isUnique ? 1 : 0 },
    },
    update: {
      totalViews: { increment: 1 },
      uniqueViews: { increment: isUnique ? 1 : 0 },
    },
  });

  return NextResponse.json({
    success: true,
    data: {
      id: invitation.id,
      slug: invitation.slug,
      templateSlug: invitation.template?.slug,
      tier: invitation.tierCode.toLowerCase(),
      cover: invitation.coverAssets ?? {},
      events: invitation.events,
      venue: invitation.venue,
      dresscode: invitation.dresscode,
      verse: invitation.verse,
      sectionConfig: invitation.sectionConfig,
      customContent: invitation.customContent,
      gifts: invitation.gifts,
      music: { youtubeUrl: invitation.musicUrl, autoplayOnCoverOpen: true },
      guest: {
        greeting: invitation.guestGreeting,
        name: 'Tamu Undangan',
        openInvitationLabel: invitation.openInvitationLabel,
        isPersonalized: false,
      },
    },
  });
}

/**
 * PATCH /api/invitations/[slug] — update invitation (owner only).
 */
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  // TODO: implement with auth + ownership check
  return NextResponse.json({ success: false, error: 'Not implemented yet' }, { status: 501 });
}
