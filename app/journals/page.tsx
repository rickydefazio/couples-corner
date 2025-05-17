import Journals from '@/components/journals/Journals';
import PageContainer from '@/components/layout/PageContainer';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Journals | Couples Corner',
  description: 'Catalog the highlights of your relationship.',
};

export default function JournalsPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <Journals />
    </PageContainer>
  );
}
