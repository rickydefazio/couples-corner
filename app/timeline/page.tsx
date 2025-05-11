import { Timeline } from '@/components/timeline/Timeline';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Timeline | Couples Corner',
  description: 'Interactive timeline of your relationship',
};

export default function TimelinePage() {
  return <Timeline />;
}
