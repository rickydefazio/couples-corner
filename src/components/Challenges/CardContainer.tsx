import React from 'react';

interface CardContainerProps {
  locked: boolean;
  children: React.ReactNode;
}

export default function CardContainer({
  locked,
  children,
}: CardContainerProps) {
  return (
    <div
      className={`relative h-[474px] w-full max-w-sm transition-transform duration-300 ease-in-out perspective-midrange hover:-translate-y-1 ${locked ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
    >
      {children}
    </div>
  );
}
