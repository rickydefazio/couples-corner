import PageContainer from '@/components/layout/PageContainer';
import Memories from '@/components/memories/Memories';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Memories | Couples Corner',
  description: 'A collection of memories from your relationship',
};

export default function MemoriesPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <Memories />
    </PageContainer>
  );
}
