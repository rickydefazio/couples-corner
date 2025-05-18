'use client';

import { createContext, ReactNode, useContext } from 'react';

import { Tables } from '@/database.types';
import {
  calculateCompletedYears,
  getDaysUntilNextAnniversary,
} from '@/lib/utils';

interface RelationshipContextType {
  completedYears: number;
  startDate: string;
  relationshipId: string | null;
  daysUntilNextAnniversary: number;
}

const RelationshipContext = createContext<RelationshipContextType | null>(null);

export function RelationshipProvider({
  children,
  relationship,
}: {
  children: ReactNode;
  relationship: Pick<Tables<'relationships'>, 'id' | 'start_date'> | null;
}) {
  const startDate =
    relationship?.start_date || new Date().toISOString().split('T')[0];
  const relationshipId = relationship?.id || '';
  const completedYears = calculateCompletedYears(startDate);

  const daysUntilNextAnniversary = getDaysUntilNextAnniversary(startDate);

  const value = {
    completedYears,
    startDate,
    relationshipId,
    daysUntilNextAnniversary,
  };

  return (
    <RelationshipContext.Provider value={value}>
      {children}
    </RelationshipContext.Provider>
  );
}

export const useRelationshipContext = () => {
  const context = useContext(RelationshipContext);

  if (!context) {
    throw new Error(
      'useRelationship must be used within a RelationshipProvider'
    );
  }

  return context;
};
