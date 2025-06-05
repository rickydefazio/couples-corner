import PageContainer from '@/components/layout/PageContainer';
import Moment from '@/components/moment/Moment';
import { coreCollection } from '@/data/coreCollection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Featured | Couples Corner',
  description: 'Featured moments from Couples Corner',
};

export default function FeaturedPage() {
  return (
    <PageContainer className="py-12">
      <Moment moment={coreCollection[0]} />
    </PageContainer>
  );
}
