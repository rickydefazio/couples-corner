import AnniversarySection from '@/components/journals/AnniversarySection';
import PageContainer from '@/components/layout/PageContainer';

export default function JournalsPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <AnniversarySection />
    </PageContainer>
  );
}
