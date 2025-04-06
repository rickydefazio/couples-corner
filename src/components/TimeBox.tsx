import React from 'react';

interface TimeBoxProps {
  value: number;
  label: string;
}

export default function TimeBox({ value, label }: TimeBoxProps) {
  return (
    <div className='time-box flex flex-col items-center min-w-[100px] p-4 bg-white rounded-lg shadow-sm transition-all hover:-translate-y-1 hover:shadow-md'>
      <span className='time text-4xl font-bold text-[#e74c3c]'>{value}</span>
      <span className='label text-sm text-gray-500 uppercase tracking-wider mt-2'>
        {label}
      </span>
    </div>
  );
}
