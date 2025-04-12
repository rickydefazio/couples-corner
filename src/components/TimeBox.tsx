import React from 'react';

interface TimeBoxProps {
  value: number;
  label: string;
}

export default function TimeBox({ value, label }: TimeBoxProps) {
  return (
    <div className='w-1/3 md:w-1/4 lg:w-1/8 xl:w-1/7 flex justify-center p-1 sm:p-2 lg:flex-grow'>
      <div className='flex flex-col items-center min-w-0 w-full xs:min-w-[80px] sm:min-w-[90px] md:min-w-[100px] p-2 sm:p-3 md:p-4 bg-white rounded-lg shadow-sm transition-all hover:-translate-y-1 hover:shadow-md'>
        <span
          className={`time text-2xl sm:text-3xl md:text-4xl font-bold ${
            label === 'Years' || label === 'Months'
              ? 'text-color-primary'
              : 'text-slate-700'
          }`}
        >
          {value}
        </span>
        <span className='label text-xs sm:text-sm text-gray-500 uppercase tracking-wider mt-1 sm:mt-2'>
          {label}
        </span>
      </div>
    </div>
  );
}
