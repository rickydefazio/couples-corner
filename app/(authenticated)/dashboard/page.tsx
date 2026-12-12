import Dashboard from '@/components/dashboard/Dashboard';
import { requireOnboardedUser } from '@/lib/auth';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: '',
};

export default async function DashboardPage() {
  await requireOnboardedUser();

  return <Dashboard />;
}
