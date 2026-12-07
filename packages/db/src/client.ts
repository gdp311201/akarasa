/**
 * Prisma client singleton — avoid exhausting DB connections in dev.
 * Use this everywhere: `import { db } from '@akarasa/db'`.
 */
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = db;
}

export { PrismaClient } from '@prisma/client';
export type { Tier, Template, Invitation, Guest, RSVP, Gift, Order, Couple, User } from '@prisma/client';
