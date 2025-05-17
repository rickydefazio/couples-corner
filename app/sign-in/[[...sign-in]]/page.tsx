import PageContainer from '@/components/layout/PageContainer';
import { SignIn } from '@clerk/nextjs';
import { Metadata } from 'next/types';

export const metadata: Metadata = {
  title: 'Sign In | Couples Corner',
};

export default function SignInPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <div className="flex items-center justify-center">
        <SignIn />
      </div>
    </PageContainer>
  );
}
