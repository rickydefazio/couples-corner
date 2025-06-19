'use client';

import { ClientCoupleDataSchema, CoupleData } from '@/lib/models/couple';
import { getDaysUntilAnniversary } from '@/utils';
import { createContext, ReactNode, useContext } from 'react';

export type CoupleContextData = CoupleData & {
  daysUntilAnniversary: number;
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

  const daysUntilAnniversary = getDaysUntilAnniversary(
    couple.relationshipStartDate
  );

  const contextData = {
    ...safeCouple,
    daysUntilAnniversary,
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
