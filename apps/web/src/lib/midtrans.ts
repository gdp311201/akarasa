/**
 * Midtrans Snap integration.
 * Docs: https://docs.midtrans.com/snap
 */
import { db, orderRepo } from '@akarasa/db';
import type { TierCode } from '@akarasa/types';

interface SnapRequest {
  transaction_details: {
    order_id: string;
    gross_amount: number;
  };
  customer_details?: {
    first_name?: string;
    email?: string;
    phone?: string;
  };
  item_details?: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
    category?: string;
  }>;
  credit_card?: {
    secure?: boolean;
  };
  callbacks?: {
    finish?: string;
  };
}

interface SnapResponse {
  token: string;
  redirect_url: string;
}

const SNAP_BASE_URL = process.env.MIDTRANS_SNAP_URL ?? 'https://app.sandbox.midtrans.com/snap';
const SERVER_KEY = process.env.MIDTRANS_SERVER_KEY!;

/**
 * Create a Midtrans Snap transaction. Returns the snap token + redirect URL.
 */
export async function createSnapTransaction(req: SnapRequest): Promise<SnapResponse> {
  const authHeader = Buffer.from(`${SERVER_KEY}:`).toString('base64');

  const response = await fetch(`${SNAP_BASE_URL.replace('/snap/snap.js', '')}/snap/v1/transactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${authHeader}`,
    },
    body: JSON.stringify(req),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Midtrans error ${response.status}: ${error}`);
  }

  return response.json();
}

/**
 * Verify a Midtrans notification signature.
 * Signature = SHA512(order_id + status_code + gross_amount + SERVER_KEY)
 */
export function verifyNotificationSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  signatureKey: string,
): boolean {
  const crypto = require('node:crypto');
  const expected = crypto
    .createHash('sha512')
    .update(orderId + statusCode + grossAmount + SERVER_KEY)
    .digest('hex');
  return expected === signatureKey;
}

/**
 * Helper to create a full Midtrans transaction for an akarasa order.
 */
export async function createOrderTransaction(
  orderId: string,
  userId: string,
  tier: { code: string; name: string; price: number },
  addOns: Array<{ slug: string; name: string; price: number }>,
  customer: { email: string; name?: string; phone?: string },
) {
  const grossAmount = tier.price + addOns.reduce((s, a) => s + a.price, 0);
  const items = [
    { id: tier.code, name: `Paket ${tier.name}`, price: tier.price, quantity: 1, category: 'tier' },
    ...addOns.map((a) => ({ id: a.slug, name: a.name, price: a.price, quantity: 1, category: 'addon' })),
  ];

  const snap = await createSnapTransaction({
    transaction_details: { order_id: orderId, gross_amount: grossAmount },
    customer_details: {
      first_name: customer.name,
      email: customer.email,
      phone: customer.phone,
    },
    item_details: items,
    credit_card: { secure: true },
    callbacks: { finish: `${process.env.NEXT_PUBLIC_APP_URL}/app/checkout/${orderId}/status` },
  });

  // Persist snap token + URL on the order
  await db.order.update({
    where: { id: orderId },
    data: {
      midtransOrderId: orderId,
      midtransSnapUrl: snap.redirect_url,
    },
  });

  return snap;
}

export type { SnapRequest, SnapResponse, TierCode };
