import { stripe } from '@/lib/stripe/init';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { headers } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

// Stripe calls this when a payment is made.
export async function POST(req: NextRequest) {
  const body = await req.text();

  // Stripe Signature is used to verify the webhook is coming from Stripe
  const signature = (await headers()).get('Stripe-Signature') as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  const supabase = await createAdminSupabaseClient();
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`❌ Error message: ${err.message}`);

      return NextResponse.json(
        { error: `Webhook Error: ${err.message}` },
        { status: 400 }
      );
    } else {
      console.error(`❌ Error message: ${err}`);

      return NextResponse.json(
        { error: `Webhook Error: ${err}` },
        { status: 400 }
      );
    }
  }

  // Handle the 'checkout.session.completed' event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId; // This is the clerk_id

    if (!userId) {
      return NextResponse.json(
        { error: 'Webhook Error: Missing user ID in metadata' },
        { status: 400 }
      );
    }

    // Fetch the couple's primary key using the clerk_id
    const { data: coupleData, error: coupleError } = await supabase
      .from('couples')
      .select('id')
      .eq('clerk_id', userId)
      .single();

    if (coupleError || !coupleData) {
      console.error(
        'Webhook Error: Could not find couple for clerk_id:',
        userId,
        coupleError
      );
      return NextResponse.json(
        { error: 'Database query failed: could not find couple.' },
        { status: 500 }
      );
    }

    // Perform updates and inserts using the correct IDs
    const { error: couplesUpdateError } = await supabase
      .from('couples')
      .update({ has_core_collection: true })
      .eq('id', coupleData.id);

    if (couplesUpdateError) {
      console.error('Supabase update error:', couplesUpdateError);
      return NextResponse.json(
        { error: 'Database update failed' },
        { status: 500 }
      );
    }

    // TODO: create orders table and insert into the orders table using the couple_id foreign key
    const { error: ordersInsertError } = await supabase.from('orders').insert({
      couple_id: coupleData.id,
      amount: session.amount_total,
      currency: session.currency,
      status: 'paid',
      stripe_session_id: session.id,
      collection_id: '550e8400-e29b-41d4-a716-446655440000',
    });

    if (ordersInsertError) {
      console.error('Supabase insert error:', ordersInsertError);
      // TODO: handle this more gracefully, as the user has paid but the order wasn't recorded.
      return NextResponse.json(
        { error: 'Database insert failed' },
        { status: 500 }
      );
    }

    console.log(
      `✅ Successful payment for couple ${coupleData.id}. Order created.`
    );
  }

  return NextResponse.json({ received: true });
}
