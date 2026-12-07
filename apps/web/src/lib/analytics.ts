/**
 * PostHog analytics — server-side + client helpers.
 * Tracks 10 mandatory events for conversion funnel.
 */
import { PostHog } from 'posthog-node';

let serverClient: PostHog | null = null;

function getServerClient(): PostHog | null {
  if (!process.env.NEXT_PUBLIC_POSTHOG_KEY) return null;
  if (!serverClient) {
    serverClient = new PostHog(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
      host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://app.posthog.com',
    });
  }
  return serverClient;
}

export const analytics = {
  track(event: string, properties: Record<string, unknown> = {}, distinctId = 'anonymous') {
    const client = getServerClient();
    if (!client) return;
    client.capture({ event, distinctId, properties });
  },

  identify(distinctId: string, properties: Record<string, unknown> = {}) {
    const client = getServerClient();
    if (!client) return;
    client.identify({ distinctId, properties });
  },

  async flush() {
    const client = getServerClient();
    if (!client) return;
    await client.shutdown();
  },
};

/**
 * 10 mandatory conversion events — tracked on every funnel touchpoint.
 * Mirror these in the client-side PostHog init too.
 */
export const EVENTS = {
  pageView: 'page_view',
  clickCreate: 'click_create',              // CTA "Buat Undangan"
  clickKatalog: 'click_katalog',            // CTA "Lihat Katalog"
  clickPackage: (tier: string) => `click_package_${tier}`,  // per-tier
  clickConsult: 'click_consult',            // WhatsApp consult
  clickFloatingWA: 'click_floating_wa',    // floating WhatsApp button
  clickCheckout: 'click_checkout',          // checkout start
  clickCustomDomain: 'click_custom_domain',
  clickQR: 'click_qr',
  clickIslamTier: 'click_islam_tier',       // diferensiasi
  clickPreview: 'click_preview',            // preview template
  invitationViewed: 'invitation_viewed',
  rsvpSubmitted: 'rsvp_submitted',
  giftCopied: 'gift_copied',
  paymentSuccess: 'payment_success',
} as const;
