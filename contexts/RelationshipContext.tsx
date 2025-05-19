'use client';

import { createContext, ReactNode, useContext } from 'react';

import { Tables } from '@/database.types';
import {
  calculateCompletedYears,
  getDaysUntilNextAnniversary,
} from '@/lib/utils';

interface RelationshipContext {
  completedYears: number;
  startDate: string;
  relationshipId: string | null;
  daysUntilNextAnniversary: number;
}

const RelationshipContext = createContext<RelationshipContext | null>(null);

export type RelationshipData = Pick<
  Tables<'relationships'>,
  | 'id'
  | 'start_date'
  | 'relationship_status'
  | 'has_children'
  | 'shared_activities'
>;

export function RelationshipProvider({
  children,
  relationship,
}: {
  children: ReactNode;
  relationship: RelationshipData | null;
}) {
  const startDate =
    relationship?.start_date || new Date().toISOString().split('T')[0];
  const relationshipId = relationship?.id || '';
  const relationshipStatus = relationship?.relationship_status || '';
  const hasChildren = relationship?.has_children || false;
  const sharedActivities = relationship?.shared_activities || [];
  const completedYears = calculateCompletedYears(startDate);

  const daysUntilNextAnniversary = getDaysUntilNextAnniversary(startDate);

  const value = {
    completedYears,
    startDate,
    relationshipId,
    daysUntilNextAnniversary,
    relationshipStatus,
    hasChildren,
    sharedActivities,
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
