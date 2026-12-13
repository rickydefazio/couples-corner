'use client';

import { ClientCoupleDataSchema, CoupleData } from '@/lib/models/couple';
import { getDaysUntilAnniversary } from '@/utils';
import { createContext, ReactNode, useContext } from 'react';

export type CoupleContextData = CoupleData & {
  daysUntilAnniversary: number;
};

const CoupleContext = createContext<CoupleData | undefined>(undefined);

export function CoupleProvider({
  children,
  couple,
}: {
  children: ReactNode;
  couple: CoupleData;
}) {
  const safeCouple = ClientCoupleDataSchema.parse(couple);

  return (
    <CoupleContext.Provider value={safeCouple}>
      {children}
    </CoupleContext.Provider>
  );
}

export const useCoupleContext = (): CoupleContextData => {
  const context = useContext(CoupleContext);

  if (!context) {
    throw new Error('useCoupleContext must be used within a CoupleProvider');
  }

  // The dashboard clock re-renders at midnight even if the layout stays mounted.
  return {
    ...context,
    daysUntilAnniversary: getDaysUntilAnniversary(
      context.relationshipStartDate
    ),
  };
};
