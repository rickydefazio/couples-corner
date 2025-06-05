import { getCouple } from '@/app/actions/getCouple';
import { CoupleProvider } from '@/contexts/CoupleContext';
import { redirect } from 'next/navigation';

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const couple = await getCouple();

  if (!couple) {
    redirect('/sign-in');
  }

  return <CoupleProvider couple={couple}>{children}</CoupleProvider>;
}
