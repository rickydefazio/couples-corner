import FeaturesGrid from '@/components/FeaturesGrid';
import Hero from '@/components/home/Hero';
import HowItWorks from '@/components/HowItWorks';
import Divider from '@/components/layout/Divider';
import ValueProposition from '@/components/ValueProposition';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Divider />

      <ValueProposition />

      <Divider />
      <FeaturesGrid />
      <Divider />

      <HowItWorks />
    </>
  );
}
