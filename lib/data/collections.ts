import 'server-only';

import { coreCollection } from '@/lib/data/coreCollection';
import { type MomentType } from '@/lib/data/types';
import { type UUID } from 'crypto';

/**
 * Each collection is a group of moments that are related to each other.
 */
export const collections: readonly {
  id: UUID;
  name: string;
  data: readonly MomentType[];
}[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'core',
    data: coreCollection,
  },
] as const;
