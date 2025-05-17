import PageContainer from '@/components/layout/PageContainer';
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <SignUp />
    </PageContainer>
  );
}
