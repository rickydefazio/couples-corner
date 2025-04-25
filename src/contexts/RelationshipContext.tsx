'use client';

import { useMilestones } from '@/hooks/useMilestones';
import { useTimeTracking } from '@/hooks/useTimeTracking';
import { createContext, ReactNode, useContext, useState } from 'react';

interface DateTimeData {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface RelationshipContextType {
  startDate: string;
  setStartDate: (date: string) => void;
  completedYears: number;
  dateTimeData: DateTimeData | null;
}

const RelationshipContext = createContext<RelationshipContextType | null>(null);

export function RelationshipProvider({
  children,
  initialStartDate = '2022-07-30', // TODO: Remove this once we have a DB integration
}: {
  children: ReactNode;
  initialStartDate?: string;
}) {
  // TODO: Initial start date should be fetched from the DB
  const [startDate, setStartDate] = useState(initialStartDate);
  const { completedYears } = useMilestones(startDate);
  const { dateTimeData } = useTimeTracking(startDate);

  const value = {
    startDate,
    setStartDate,
    completedYears,
    dateTimeData,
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
