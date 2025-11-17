import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import Creator from '@/models/Creator';
import Stripe from 'stripe';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json(
      { error: 'No signature provided' },
      { status: 400 }
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    console.error('Webhook signature verification failed:', error);
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  try {
    await dbConnect();

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        await handleSuccessfulPayment(session);
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        
        await handleFailedPayment(paymentIntent);
        break;
      }

      case 'checkout.session.async_payment_failed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        await handleFailedSession(session);
        break;
      }

      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        await handleExpiredSession(session);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    );
  }
}

// Обробка успішного платежу
async function handleSuccessfulPayment(session: Stripe.Checkout.Session) {
  const metadata = session.metadata;
  
  if (!metadata?.creatorId) {
    console.error('No creatorId in metadata');
    return;
  }

  // Створення або оновлення донату
  const donationData = {
    creator: metadata.creatorId,
    donor: metadata.userId || undefined,
    amount: session.amount_total || 0,
    currency: session.currency || 'usd',
    message: metadata.message || '',
    isAnonymous: metadata.isAnonymous === 'true',
    donorName: session.customer_details?.name || 'Anonymous',
    donorEmail: session.customer_details?.email || '',
    status: 'succeeded' as const,
    stripeSessionId: session.id,
    stripePaymentIntentId: session.payment_intent as string,
  };

  const donation = await Donation.findOneAndUpdate(
    { stripeSessionId: session.id },
    donationData,
    { upsert: true, new: true }
  );

  // Оновлення статистики креатора
  await Creator.findByIdAndUpdate(metadata.creatorId, {
    $inc: {
      totalDonations: session.amount_total || 0,
      donationsCount: 1,
    },
  });

  console.log('✅ Payment successful:', donation._id);
}

// Обробка невдалого платежу
async function handleFailedPayment(paymentIntent: Stripe.PaymentIntent) {
  const sessionId = paymentIntent.metadata?.sessionId || `failed_${paymentIntent.id}`;

  await Donation.findOneAndUpdate(
    { stripeSessionId: sessionId },
    {
      status: 'failed',
      stripePaymentIntentId: paymentIntent.id,
    },
    { upsert: true }
  );

  console.log('❌ Payment failed:', paymentIntent.id);
}

// Обробка невдалої сесії
async function handleFailedSession(session: Stripe.Checkout.Session) {
  await Donation.findOneAndUpdate(
    { stripeSessionId: session.id },
    { status: 'failed' },
    { upsert: true }
  );

  console.log('❌ Session payment failed:', session.id);
}

// Обробка прострочених сесій
async function handleExpiredSession(session: Stripe.Checkout.Session) {
  await Donation.findOneAndUpdate(
    { stripeSessionId: session.id },
    { status: 'failed' },
    { upsert: true }
  );

  console.log('⏰ Session expired:', session.id);
}