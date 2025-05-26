'use client';

import { createContext, ReactNode, useContext } from 'react';

import { Tables } from '@/database.types';
import { getDaysUntilNextAnniversary } from '@/lib/utils';

interface CoupleContext {
  relationshipStartDate: string;
  hasCoreCollectionAccess: boolean;
  coupleId: string | null;
  daysUntilNextAnniversary: number;
  coupleName: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletedAt: string | null;
}

const CoupleContext = createContext<CoupleContext | null>(null);

export type CoupleData = Pick<
  Tables<'couples'>,
  | 'id'
  | 'relationship_start_date'
  | 'has_core_collection_access'
  | 'couple_name'
  | 'current_streak'
  | 'longest_streak'
  | 'last_completed_at'
>;

export function CoupleProvider({
  children,
  couple,
}: {
  children: ReactNode;
  couple: CoupleData | null;
}) {
  // TODO: Find a better way to handle default values
  const relationshipStartDate =
    couple?.relationship_start_date || new Date().toISOString().split('T')[0];
  const coupleId = couple?.id || '';
  const hasCoreCollectionAccess = couple?.has_core_collection_access || false;
  const coupleName = couple?.couple_name || '';
  const currentStreak = couple?.current_streak || 0;
  const longestStreak = couple?.longest_streak || 0;
  const lastCompletedAt = couple?.last_completed_at || null;
  const daysUntilNextAnniversary = getDaysUntilNextAnniversary(
    relationshipStartDate
  );

  const value = {
    relationshipStartDate,
    coupleId,
    daysUntilNextAnniversary,
    hasCoreCollectionAccess,
    coupleName,
    currentStreak,
    longestStreak,
    lastCompletedAt,
  };

  return (
    <CoupleContext.Provider value={value}>{children}</CoupleContext.Provider>
  );
}

export const useCoupleContext = () => {
  const context = useContext(CoupleContext);

  if (!context) {
    throw new Error('useCouple must be used within a CoupleProvider');
  }

  return context;
};
