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
  isPremium = false,
}: PricingTierCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  return (
    <div
      className={`flex flex-1 flex-col rounded-xl p-6 text-left shadow-md transition-all hover:shadow-lg ${
        isPremium
          ? 'border-primary to-primary/10 border-2 bg-gradient-to-br from-white'
          : 'border'
      } `}
    >
      <h3
        className={`mb-2 text-2xl font-bold ${
          isPremium ? 'text-primary font-secondary' : 'text-slate-700'
        }`}
      >
        {title}
      </h3>
      <div className="mb-4">
        <span
          className={`text-3xl font-bold ${isPremium ? 'text-primary' : ''}`}
        >
          {price}
        </span>
        {pricePeriod && (
          <span className="ml-1 text-sm text-slate-700">{pricePeriod}</span>
        )}
      </div>
      <p className="mb-4 font-medium text-slate-700">{description}</p>

      <div className="mb-6">
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="flex h-[1lh] items-center">
                <span className="text-xs">❤️</span>
              </span>
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        ref={buttonRef}
        onClick={() => setIsTriggered(true)}
        className={`mt-auto w-full cursor-pointer rounded-full px-4 py-2 font-bold transition-colors active:scale-95 ${
          isPremium
            ? 'bg-primary hover:bg-primary-dark animate-pulse text-white'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        } `}
      >
        {buttonText}
      </button>
    </div>
  );
}
