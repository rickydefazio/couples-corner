import { Database } from '@/database.types';
import { auth } from '@clerk/nextjs/server';
import { createClient } from '@supabase/supabase-js';

export const createServerSupabaseClient = async () => {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      // Fresh token is fetched for each request
      accessToken: async () => (await auth()).getToken(),
    }
  );
};
