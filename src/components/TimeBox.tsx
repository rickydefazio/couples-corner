import React from 'react';

interface TimeBoxProps {
  value: number;
  label: string;
}

export default function TimeBox({ value, label }: TimeBoxProps) {
  return (
    <div className="flex w-1/3 flex-grow justify-center p-1 sm:flex-grow-0 sm:p-2 md:w-1/4 md:flex-grow-0 lg:w-1/8 lg:flex-grow xl:w-1/7">
      <div className="xs:min-w-[80px] flex w-full min-w-0 flex-col items-center rounded-lg bg-white p-2 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md sm:min-w-[90px] sm:p-3 md:min-w-[100px] md:p-4">
        <span
          className={`time text-2xl font-bold sm:text-3xl md:text-4xl ${
            label === 'Years' || label === 'Months'
              ? 'text-color-primary'
              : 'text-slate-700'
          }`}
        >
          {value}
        </span>
        <span className="label mt-1 text-xs tracking-wider text-gray-500 uppercase sm:mt-2 sm:text-sm">
          {label}
        </span>
      </div>
    </div>
  );
}
