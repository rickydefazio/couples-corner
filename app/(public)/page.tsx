import Landing from '@/components/landing/Landing';
import { coreCollection } from '@/lib/data/coreCollection';
import { getCurrentFeaturedMoment } from '@/utils/getCurrentFeaturedMoment';

/**
 * This page showcases a moment from the core collection every month.
 */
export default function LandingPage() {
  const featuredMoment = getCurrentFeaturedMoment(coreCollection);

  // TODO: Consider handling the case of no featured moment to avoid runtime errors
  return <Landing featuredMoment={featuredMoment!} />;
}
