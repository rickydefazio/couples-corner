'use client';

import { useState } from 'react';

export function useJournal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const openJournal = (year: number) => {
    setSelectedYear(year);
    setIsOpen(true);
  };

  const closeJournal = () => {
    setIsOpen(false);
    setSelectedYear(null);
  };

  return {
    isOpen,
    selectedYear,
    openJournal,
    closeJournal,
  };
}
