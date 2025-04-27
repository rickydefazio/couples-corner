'use client';

import { createContext, ReactNode, useContext } from 'react';

import { useMilestones } from '@/hooks/useMilestones';

interface RelationshipContextType {
  completedYears: number;
  startDate: string;
}

const RelationshipContext = createContext<RelationshipContextType | null>(null);

export function RelationshipProvider({
  children,
  initialStartDate,
}: {
  children: ReactNode;
  initialStartDate: string;
}) {
  const { completedYears } = useMilestones(initialStartDate);

  const value = {
    completedYears,
    startDate: initialStartDate,
  };

  return (
    <RelationshipContext.Provider value={value}>
      {children}
    </RelationshipContext.Provider>
  );
}

export const useRelationship = () => {
  const context = useContext(RelationshipContext);

  if (!context) {
    throw new Error(
      'useRelationship must be used within a RelationshipProvider'
    );
  }

  return context;
};
