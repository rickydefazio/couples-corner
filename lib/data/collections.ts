import 'server-only';

import { coreCollection } from '@/lib/data/coreCollection';
import { type MomentType } from '@/lib/data/types';

/**
 * Each collection is a group of moments that are related to each other.
 */
export const collections: readonly {
  name: string;
  data: readonly MomentType[];
}[] = [
  {
    name: 'core',
    data: coreCollection,
  },
] as const;
