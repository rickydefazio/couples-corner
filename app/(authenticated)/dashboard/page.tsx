import Dashboard from '@/components/dashboard/Dashboard';
import { requireOnboardedUser } from '@/lib/auth';
import { coreCollection } from '@/lib/data/coreCollection';
import { getMemories } from '@/lib/supabase/memories';
import { getCurrentFeaturedMoment } from '@/utils/getCurrentFeaturedMoment';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description:
    'See your time together, celebrate milestones, and find your next moment.',
};

export default async function DashboardPage() {
  const userId = await requireOnboardedUser();
  const memories = await getMemories(userId);

  return (
    <Dashboard
      memories={memories}
      featuredMoment={getCurrentFeaturedMoment(coreCollection)}
    />
  );
}
