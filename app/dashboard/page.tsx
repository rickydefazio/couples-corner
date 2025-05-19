import { Metadata } from 'next/types';

import QuickNavGrid from '@/components/dashboard/QuickNavGrid';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import UpcomingReminders from '@/components/dashboard/UpcomingReminders';
import PageContainer from '@/components/layout/PageContainer';
import CelebrationIdea from '@/components/memories/CelebrationIdea';
import { Award } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: 'Your relationship dashboard.',
};

export default function DashboardPage() {
  return (
    <PageContainer className="py-10 sm:py-16 md:py-20 lg:py-24">
      <TimeTrackerCard />

      <QuickNavGrid />

      {/* Year in Review call-to-action */}
      <div className="to-primary-lighest from-primary my-10 rounded-xl bg-gradient-to-r p-6 text-white shadow-md">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center">
              <Award className="mr-2 h-6 w-6" />
              <h3 className="font-primary text-xl font-semibold">
                2024 Year in Review
              </h3>
            </div>
            <p className="mt-2 max-w-lg">
              Relive your favorite moments from last year with our beautifully
              crafted summary.
            </p>
          </div>
          <button className="bg-primary hover:bg-primary-dark rounded-lg px-6 py-3 font-medium text-white transition-colors">
            View Memories
          </button>
        </div>
      </div>

      <div className="my-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <UpcomingReminders className="md:col-span-1" />
        <CelebrationIdea className="md:col-span-2" />
      </div>
    </PageContainer>
  );
}
