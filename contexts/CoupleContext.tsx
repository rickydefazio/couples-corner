'use client';

import { ClientCoupleDataSchema, CoupleData } from '@/lib/types/couple';
import { getDaysUntilNextAnniversary } from '@/utils';
import { createContext, ReactNode, useContext } from 'react';

export type CoupleContextData = CoupleData & {
  daysUntilNextAnniversary: number;
};

const CoupleContext = createContext<CoupleContextData | undefined>(undefined);

export function CoupleProvider({
  children,
  couple,
}: {
  children: ReactNode;
  couple: CoupleData;
}) {
  const safeCouple = ClientCoupleDataSchema.parse(couple);

  const daysUntilNextAnniversary = getDaysUntilNextAnniversary(
    couple.relationshipStartDate
  );

  const contextData = {
    ...safeCouple,
    daysUntilNextAnniversary,
  };

  return (
    <CoupleContext.Provider value={contextData}>
      {children}
    </CoupleContext.Provider>
  );
}

export const useCoupleContext = () => {
  const context = useContext(CoupleContext);

  if (!context) {
    throw new Error('useCoupleContext must be used within a CoupleProvider');
  }

  return context;
};
