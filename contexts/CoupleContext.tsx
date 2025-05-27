'use client';

import { createContext, ReactNode, useContext } from 'react';

import { ClientCoupleDataSchema, CoupleData } from '@/lib/types/couple';
import { getDaysUntilNextAnniversary } from '@/lib/utils';

type CoupleContextData = CoupleData & {
  daysUntilNextAnniversary: number;
};

const CoupleContext = createContext<CoupleContextData | null>(null);

export function CoupleProvider({
  children,
  couple,
}: {
  children: ReactNode;
  couple: CoupleData | null;
}) {
  const safeCouple = ClientCoupleDataSchema.parse(couple ?? {});

  const daysUntilNextAnniversary = getDaysUntilNextAnniversary(
    couple?.relationshipStartDate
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
    throw new Error('useCouple must be used within a CoupleProvider');
  }

  return context;
};
