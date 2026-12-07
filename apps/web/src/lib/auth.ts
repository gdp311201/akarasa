import NextAuth from 'next-auth';
import { PrismaAdapter } from '@auth/prisma-adapter';
import Google from 'next-auth/providers/google';
import Email from 'next-auth/providers/email';
import { db } from '@akarasa/db';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY ?? 're_dummy_build_key');

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: 'database' },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Email({
      server: {
        host: 'smtp.resend.com',
        port: 465,
        auth: { user: 'resend', pass: process.env.RESEND_API_KEY! },
      },
      from: process.env.RESEND_FROM!,
      sendVerificationRequest: async ({ identifier, url, provider }) => {
        await resend.emails.send({
          from: provider.from ?? 'noreply@akarasa.id',
          to: identifier,
          subject: 'Masuk ke akarasa — tautan ajaib Anda',
          html: `
            <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
              <h1 style="font-size: 24px; color: #2B2419;">akarasa</h1>
              <p style="color: #4A4038;">Klik tautan di bawah untuk masuk ke akun akarasa Anda:</p>
              <a href="${url}" style="display: inline-block; background: #4A3F2E; color: #FFFCF5; padding: 12px 24px; border-radius: 999px; text-decoration: none; margin: 16px 0;">Masuk ke akarasa</a>
              <p style="color: #8B8378; font-size: 12px;">Tautan ini berlaku 24 jam. Jika Anda tidak meminta masuk, abaikan email ini.</p>
            </div>
          `,
        });
      },
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    verifyRequest: '/login/verify',
    error: '/login/error',
  },
});
