import Landing from '@/components/landing/Landing';
import { coreCollection } from '@/lib/data/coreCollection';

/**
 * This page showcases a moment from the core collection every month.
 */
export default function LandingPage() {
  const featuredMoment = coreCollection.find((m) => m.isFeatured);

  // TODO: Consider handling the case of no featured moment to avoid runtime errors
  return <Landing featuredMoment={featuredMoment!} />;
}
