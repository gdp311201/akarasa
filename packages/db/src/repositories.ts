/**
 * Repository pattern — typed data access layer.
 * All DB queries should go through these, not raw `db.x.findMany` in routes.
 */
import { db } from './client';
import type { Prisma } from '@prisma/client';

// ---------------------------------------------------------------------------
// Invitation repository
// ---------------------------------------------------------------------------

export const invitationRepo = {
  findBySlug: (slug: string) =>
    db.invitation.findUnique({
      where: { slug },
      include: {
        couple: true,
        template: true,
        tier: true,
        gifts: { where: { isHidden: false }, orderBy: { sortOrder: 'asc' } },
        analytics: true,
      },
    }),

  findById: (id: string) =>
    db.invitation.findUnique({
      where: { id },
      include: { couple: true, template: true, tier: true, gifts: true, analytics: true },
    }),

  findByUserId: (userId: string) =>
    db.invitation.findMany({
      where: { userId },
      include: { template: true, tier: true, _count: { select: { guests: true, rsvps: true } } },
      orderBy: { createdAt: 'desc' },
    }),

  create: (data: Prisma.InvitationCreateInput) => db.invitation.create({ data }),

  update: (id: string, data: Prisma.InvitationUpdateInput) =>
    db.invitation.update({ where: { id }, data }),

  publish: (id: string) =>
    db.invitation.update({
      where: { id },
      data: { status: 'PUBLISHED', publishedAt: new Date() },
    }),

  archive: (id: string) =>
    db.invitation.update({ where: { id }, data: { status: 'ARCHIVED' } }),

  delete: (id: string) => db.invitation.delete({ where: { id } }),
};

// ---------------------------------------------------------------------------
// Guest repository
// ---------------------------------------------------------------------------

export const guestRepo = {
  findByInvitation: (invitationId: string) =>
    db.guest.findMany({ where: { invitationId }, orderBy: [{ groupLabel: 'asc' }, { name: 'asc' }] }),

  findByToken: (token: string) => db.guest.findUnique({ where: { inviteToken: token } }),

  create: (data: Prisma.GuestCreateInput) => db.guest.create({ data }),

  createMany: (guests: Prisma.GuestCreateManyInput[]) =>
    db.guest.createMany({ data: guests, skipDuplicates: true }),

  update: (id: string, data: Prisma.GuestUpdateInput) =>
    db.guest.update({ where: { id }, data }),

  delete: (id: string) => db.guest.delete({ where: { id } }),

  markViewed: async (token: string) => {
    const guest = await db.guest.findUnique({ where: { inviteToken: token } });
    if (!guest) return null;
    return db.guest.update({
      where: { id: guest.id },
      data: { viewedAt: new Date(), openedCount: { increment: 1 } },
    });
  },

  checkIn: (qrCode: string, checkedInBy: string) =>
    db.guest.updateMany({
      where: { qrCode, checkedInAt: null },
      data: { checkedInAt: new Date(), checkedInBy },
    }),
};

// ---------------------------------------------------------------------------
// RSVP repository
// ---------------------------------------------------------------------------

export const rsvpRepo = {
  findByInvitation: (invitationId: string, opts?: { onlyPublic?: boolean; limit?: number }) =>
    db.rSVP.findMany({
      where: {
        invitationId,
        ...(opts?.onlyPublic ? { isPublic: true, isHidden: false } : {}),
      },
      orderBy: { createdAt: 'desc' },
      take: opts?.limit ?? 50,
    }),

  create: (data: Prisma.RSVPCreateInput) => db.rSVP.create({ data }),

  update: (id: string, data: Prisma.RSVPUpdateInput) =>
    db.rSVP.update({ where: { id }, data }),

  togglePin: (id: string, isPinned: boolean) =>
    db.rSVP.update({ where: { id }, data: { isPinned } }),

  hide: (id: string) => db.rSVP.update({ where: { id }, data: { isHidden: true } }),

  delete: (id: string) => db.rSVP.delete({ where: { id } }),
};

// ---------------------------------------------------------------------------
// Template repository
// ---------------------------------------------------------------------------

export const templateRepo = {
  findAll: (opts?: { series?: 'ELEGANT' | 'ROYAL'; religion?: string; publishedOnly?: boolean }) =>
    db.template.findMany({
      where: {
        ...(opts?.publishedOnly ? { isPublished: true } : {}),
        ...(opts?.series ? { series: opts.series } : {}),
        ...(opts?.religion ? { religion: opts.religion as never } : {}),
      },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    }),

  findBySlug: (slug: string) => db.template.findUnique({ where: { slug } }),

  create: (data: Prisma.TemplateCreateInput) => db.template.create({ data }),

  update: (slug: string, data: Prisma.TemplateUpdateInput) =>
    db.template.update({ where: { slug }, data }),
};

// ---------------------------------------------------------------------------
// Order & payment repository
// ---------------------------------------------------------------------------

export const orderRepo = {
  findById: (id: string) =>
    db.order.findUnique({ include: { addOns: { include: { addOn: true } }, tier: true, invitation: true } }, ),

  findByMidtransOrderId: (midtransOrderId: string) =>
    db.order.findUnique({ where: { midtransOrderId }, include: { tier: true, addOns: true } }),

  findByUserId: (userId: string) =>
    db.order.findMany({ where: { userId }, include: { tier: true }, orderBy: { createdAt: 'desc' } }),

  create: (data: Prisma.OrderCreateInput) => db.order.create({ data }),

  updateStatus: (id: string, status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED' | 'EXPIRED') =>
    db.order.update({ where: { id }, data: { status } }),

  markPaid: (id: string, paymentMethod: string, midtransOrderId: string) =>
    db.order.update({
      where: { id },
      data: { status: 'PAID', paidAt: new Date(), paymentMethod: paymentMethod as never, midtransOrderId },
    }),
};

// ---------------------------------------------------------------------------
// Analytics repository
// ---------------------------------------------------------------------------

export const analyticsRepo = {
  trackView: async (invitationId: string, isUnique: boolean) => {
    return db.invitationAnalytics.upsert({
      where: { invitationId },
      create: {
        invitationId,
        totalViews: { increment: 1 },
        uniqueViews: { increment: isUnique ? 1 : 0 },
      },
      update: {
        totalViews: { increment: 1 },
        uniqueViews: { increment: isUnique ? 1 : 0 },
      },
    });
  },

  trackEvent: async (invitationId: string, event: 'gift' | 'gallery' | 'liveStream' | 'maps') => {
    const fieldMap = {
      gift: 'giftClicks',
      gallery: 'galleryViews',
      liveStream: 'liveStreamClicks',
      maps: 'mapsClicks',
    } as const;
    return db.invitationAnalytics.upsert({
      where: { invitationId },
      create: { invitationId, [fieldMap[event]]: { increment: 1 } },
      update: { [fieldMap[event]]: { increment: 1 } },
    });
  },

  getStats: (invitationId: string) => db.invitationAnalytics.findUnique({ where: { invitationId } }),
};

// ---------------------------------------------------------------------------
// Couple repository
// ---------------------------------------------------------------------------

export const coupleRepo = {
  findByUserId: (userId: string) => db.couple.findMany({ where: { userId } }),

  findById: (id: string) => db.couple.findUnique({ where: { id } }),

  create: (data: Prisma.CoupleCreateInput) => db.couple.create({ data }),

  update: (id: string, data: Prisma.CoupleUpdateInput) =>
    db.couple.update({ where: { id }, data }),
};
