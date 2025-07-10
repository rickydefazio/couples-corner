'use server';

import { createOrRetrieveStripeCustomer } from '@/lib/stripe/createOrRetrieveStripeCustomer';
import { stripe } from '@/lib/stripe/init';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { z } from 'zod/v4';

const checkoutSchema = z.object({
  name: z.string().nonempty({
    error: 'Please enter a name for the product.',
  }),
  description: z.string().nonempty({
    error: 'Please enter a description for the product.',
  }),
  price: z.number().positive({
    error: 'Please enter a positive price.',
  }),
});

export async function createCheckoutSession(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error('User is not authenticated.');

  let customerId: string | null;
  try {
    // Ensure a Stripe customer exists for the Clerk user
    customerId = await createOrRetrieveStripeCustomer({
      userId: userId,
    });

    if (!customerId) {
      throw new Error("Couldn't create or retrieve Stripe customer.");
    }
  } catch (error) {
    console.error('Error managing Stripe customer:', error);
    throw new Error('Failed to manage customer details.');
  }

  const validationData = {
    name: formData.get('name') as string,
    description: formData.get('description') as string,
    price: Number(formData.get('price')),
  };

  const { success, data, error } = checkoutSchema.safeParse(validationData);
  if (!success) throw new Error(error.issues[0].message);

  let sessionUrl: string;

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer: customerId,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: data.name,
              description: data.description,
            },
            unit_amount: data.price, // Price in cents
          },
          quantity: 1,
        },
      ],
      // We pass the Clerk user ID in metadata to identify the user in webhooks
      metadata: {
        userId: userId,
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/`,
    });

    if (!session.url) {
      throw new Error('Failed to create Stripe Checkout session.');
    }

    sessionUrl = session.url;
  } catch (error) {
    console.error('Error creating Stripe checkout session:', error);
    throw new Error('Failed to create checkout session.');
  }

  // Next throws a special error when redirecting, so we need to redirect outside try/catch blocks
  redirect(sessionUrl);
}
