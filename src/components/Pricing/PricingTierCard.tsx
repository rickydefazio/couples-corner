'use client';

import { useConfettiEffect } from '@/hooks/useConfettiEffect';
import React, { useRef, useState } from 'react';

interface Feature {
  text: string;
}

interface PricingTierCardProps {
  title: string;
  price: string;
  pricePeriod?: string;
  description: string;
  features: Feature[];
  buttonText: string;
  isPremium?: boolean;
}

export default function PricingTierCard({
  title,
  price,
  pricePeriod,
  description,
  features,
  buttonText,
  isPremium = false
}: PricingTierCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  return (
    <div
      className={`
        text-left flex-1 rounded-xl p-6 shadow-md hover:shadow-lg transition-all flex flex-col
        ${
          isPremium
            ? 'border-2 border-red-500 bg-gradient-to-br from-white to-red-50'
            : 'border'
        }
      `}
    >
      <h3
        className={`text-2xl font-bold mb-2 ${
          isPremium ? 'text-red-500 font-secondary' : 'text-gray-700'
        }`}
      >
        {title}
      </h3>
      <div className='mb-4'>
        <span
          className={`text-3xl font-bold ${isPremium ? 'text-red-500' : ''}`}
        >
          {price}
        </span>
        {pricePeriod && (
          <span className='text-gray-500 text-sm ml-1'>{pricePeriod}</span>
        )}
      </div>
      <p className='text-gray-600 mb-4'>{description}</p>

      <div className='mb-6'>
        <ul className='space-y-2'>
          {features.map((feature, index) => (
            <li key={index} className='flex items-start'>
              <span className='mr-2 text-red-500'>❤️</span>
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        ref={buttonRef}
        onClick={() => setIsTriggered(true)}
        className={`
          w-full py-2 px-4 rounded-full font-bold transition-colors mt-auto cursor-pointer
          ${
            isPremium
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }
        `}
      >
        {buttonText}
      </button>
    </div>
  );
}
