import { NextResponse, type NextRequest } from 'next/server';
import { db, orderRepo, invitationRepo } from '@akarasa/db';
import { verifyNotificationSignature } from '@/lib/midtrans';
import { analytics, EVENTS } from '@/lib/analytics';
import { getTier } from '@akarasa/config';

/**
 * Midtrans webhook — receives payment notification.
 * Docs: https://docs.midtrans.com/notifications/webhooks
 *
 * Flow:
 * 1. Verify signature (SHA512 of order_id + status_code + gross_amount + SERVER_KEY)
 * 2. Look up order by midtransOrderId
 * 3. Update order status (PAID / FAILED / EXPIRED)
 * 4. If PAID → create Invitation record (if not exists)
 * 5. Send confirmation email (Resend)
 * 6. Track analytics event
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const {
    order_id: midtransOrderId,
    status_code: statusCode,
    gross_amount: grossAmount,
    signature_key: signatureKey,
    transaction_status: transactionStatus,
    payment_type: paymentType,
    fraud_status: fraudStatus,
  } = body as Record<string, string>;

  // Verify signature
  const isValid = verifyNotificationSignature(
    midtransOrderId,
    statusCode,
    grossAmount,
    signatureKey,
  );
  if (!isValid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  // Look up order
  const order = await orderRepo.findByMidtransOrderId(midtransOrderId);
  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  // Already processed?
  if (order.status === 'PAID') {
    return NextResponse.json({ success: true, message: 'Already processed' });
  }

  // Map Midtrans status → our status
  let newStatus: 'PENDING' | 'PAID' | 'FAILED' | 'EXPIRED' = 'PENDING';
  if (transactionStatus === 'capture' || transactionStatus === 'settlement') {
    if (fraudStatus === 'accept' || !fraudStatus) {
      newStatus = 'PAID';
    } else {
      newStatus = 'FAILED';
    }
  } else if (transactionStatus === 'pending') {
    newStatus = 'PENDING';
  } else if (transactionStatus === 'deny' || transactionStatus === 'cancel') {
    newStatus = 'FAILED';
  } else if (transactionStatus === 'expire') {
    newStatus = 'EXPIRED';
  }

  // Update order
  await orderRepo.markPaid(order.id, paymentType.toUpperCase(), midtransOrderId);
  if (newStatus !== 'PAID') {
    await orderRepo.updateStatus(order.id, newStatus);
  }

  // If PAID → create Invitation + send email + track
  if (newStatus === 'PAID' && !order.invitation) {
    const tier = getTier(order.tierCode.toLowerCase() as never);
    if (!tier) {
      return NextResponse.json({ error: 'Tier not found' }, { status: 500 });
    }

    // Generate slug (from couple name or random)
    const slug = `wedding-${order.id.slice(-8).toLowerCase()}`;

    // Calculate expiration date based on tier
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + (tier.code === 'essential' ? 3 : tier.code === 'premium' ? 6 : 12));

    // Create invitation
    const invitation = await invitationRepo.create({
      slug,
      user: { connect: { id: order.userId } },
      tier: { connect: { code: order.tierCode } },
      template: { connect: { id: order.invitation?.templateId ?? '' } },
      order: { connect: { id: order.id } },
      status: 'DRAFT',
      brideName: 'Bride',
      groomName: 'Groom',
      events: [],
      venue: {},
      rsvpEnabled: true,
      rsvpFields: tier.rsvpFields,
      qrCheckInEnabled: tier.qrCheckIn,
      expiresAt,
    });

    // Track analytics
    analytics.track(EVENTS.paymentSuccess, {
      orderId: order.id,
      invitationId: invitation.id,
      tier: tier.code,
      totalAmount: order.totalAmount,
    }, order.userId);

    // Send confirmation email (TODO: Resend template)
    // await sendOrderConfirmationEmail(order.user.email, order, invitation)
  }

  return NextResponse.json({ success: true });
}
