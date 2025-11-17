import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { stripe } from '@/lib/stripe';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    const { amount, currency, creatorId, message, isAnonymous } = await request.json();

    // Валідація
    if (!amount || amount < 50) {
      return NextResponse.json(
        { error: 'Minimum donation amount is $0.50' },
        { status: 400 }
      );
    }

    if (!creatorId) {
      return NextResponse.json(
        { error: 'Creator ID is required' },
        { status: 400 }
      );
    }

    // Метадані для Stripe
    const metadata: Record<string, string> = {
      creatorId,
      isAnonymous: isAnonymous ? 'true' : 'false',
    };

    if (session?.user?.id) {
      metadata.userId = session.user.id;
    }

    if (message) {
      metadata.message = message.substring(0, 500); // Stripe має ліміт
    }

    // Створення Stripe Checkout Session
    const checkoutSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency || 'usd',
            product_data: {
              name: 'Donation',
              description: 'Support creator',
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/donate/cancel`,
      metadata,
      customer_email: session?.user?.email || undefined,
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}