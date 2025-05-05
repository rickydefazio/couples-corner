import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Timeline | Couples Corner',
  description: 'Interactive timeline of your relationship',
};

import { Timeline } from '@/components/timeline/Timeline';

export default function TimelinePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Timeline />
    </div>
  );
}
