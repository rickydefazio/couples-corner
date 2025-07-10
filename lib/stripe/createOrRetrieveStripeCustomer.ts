import { createServerSupabaseClient } from '@/lib/supabase/server';
import { stripe } from './init';

export const createOrRetrieveStripeCustomer = async ({
  userId,
}: {
  userId: string;
}): Promise<string | null> => {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('couples')
      .select('stripe_customer_id')
      .eq('clerk_id', userId)
      .single();

    if (error) {
      console.error('Error fetching couple from database:', error);
      return null;
    }

    if (data?.stripe_customer_id) return data.stripe_customer_id;

    console.log('No customer found, creating a new one in Stripe');

    // Wrap Stripe customer creation in try-catch
    let customer;
    try {
      customer = await stripe.customers.create({
        metadata: {
          userId: userId,
        },
      });
    } catch (stripeError) {
      console.error('Failed to create Stripe customer:', stripeError);
      return null;
    }

    console.log('New customer created in Stripe:', customer.id);

    // Handle database update failure
    const { error: updateError } = await supabase
      .from('couples')
      .update({ stripe_customer_id: customer.id })
      .eq('clerk_id', userId);

    if (updateError) {
      console.error(
        'Failed to save Stripe customer ID to database:',
        updateError
      );
      // Note: Customer was created in Stripe but not saved to DB
      // You might want to implement cleanup logic here
      return null;
    }

    return customer.id;
  } catch (error) {
    console.error('Unexpected error in createOrRetrieveStripeCustomer:', error);
    return null;
  }
};
