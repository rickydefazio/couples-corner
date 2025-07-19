'use client';

import { Database } from '@/database.types';
import { useSession } from '@clerk/nextjs';
import { createClient } from '@supabase/supabase-js';

export const useSupabaseClient = () => {
  const { session } = useSession();

  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      accessToken: async () => {
        return session?.getToken() ?? null;
      },
    }
  );
};
