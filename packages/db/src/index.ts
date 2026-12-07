/**
 * @akarasa/db — Prisma database client + repositories.
 *
 * Usage:
 *   import { db, invitationRepo } from '@akarasa/db';
 *   const invitation = await invitationRepo.findBySlug('putri-budi');
 */
export { db, PrismaClient } from './client';
export type {
  Tier,
  Template,
  Invitation,
  Guest,
  RSVP,
  Gift,
  Order,
  Couple,
  User,
} from './client';

export {
  invitationRepo,
  guestRepo,
  rsvpRepo,
  templateRepo,
  orderRepo,
  analyticsRepo,
  coupleRepo,
} from './repositories';
