'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { CheckIcon, LockIcon } from '@/components/Icons';

interface Tag {
  icon: React.ReactNode;
  label: string;
}

export interface Challenge {
  id: number;
  title: string;
  description: string;
  tags: Tag[];
  spice?: '🌶️' | '🌶️🌶️' | '🌶️🌶️🌶️';
  image: string;
  completed?: boolean;
  locked?: boolean;
  isPremium?: boolean;
}

interface ChallengeCardProps {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const {
    title,
    description,
    tags,
    spice,
    image,
    completed,
    locked,
    isPremium,
  } = challenge;

  const handleCardClick = () => {
    if (locked) return;
    setShowDetails(!showDetails);
  };

  return (
    <div
      className={`relative h-full w-full max-w-sm transition-transform duration-300 ease-in-out hover:-translate-y-1 ${locked ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
    >
      <div className="h-full overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-lg">
        {!showDetails ? (
          // Front Side
          <div className="flex h-full flex-col">
            <div className="relative h-52 overflow-hidden">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />

              {isPremium && (
                <div className="absolute top-3 right-3 px-3 py-1 text-xs">
                  {spice}
                </div>
              )}

              {completed && (
                <div className="bg-primary absolute top-3 left-3 rounded-full p-1.5 text-white shadow-md">
                  <CheckIcon size={16} />
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="font-primary text-primary mb-2 text-xl">
                  {title}
                </h3>
                <p className="line-clamp-3 overflow-hidden text-sm text-gray-600">
                  {description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-xs text-gray-600"
                  >
                    {tag.icon}
                    <span>{tag.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {!locked && (
              <div className="px-4 pb-4">
                <button
                  onClick={handleCardClick}
                  className="border-primary text-primary hover:bg-primary/5 w-full cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium active:scale-95"
                >
                  View Details
                </button>
              </div>
            )}
          </div>
        ) : (
          // Details View
          <div className="flex h-full flex-col p-5">
            <div className="flex-1">
              <h3 className="font-primary text-primary mb-4 text-2xl">
                {title}
              </h3>
              <p className="mb-6 text-gray-600">{description}</p>

              <div className="mb-4">
                <h4 className="font-bold text-gray-700">What to expect:</h4>
                <ul className="mt-2 space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
                    Intimate moments together
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
                    Emotional connection
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="bg-primary inline-block h-1 w-1 rounded-full"></span>
                    Surprising revelations
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCardClick}
                className="border-primary text-primary hover:bg-primary/5 flex-1 cursor-pointer rounded-full border font-bold active:scale-95"
              >
                Back
              </button>
              <button className="bg-primary hover:bg-primary-dark flex-1 cursor-pointer rounded-full font-bold text-white transition hover:-translate-y-1 active:scale-95">
                Select
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Premium lock overlay */}
      {locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-slate-900/50 p-6 text-center text-white backdrop-blur-sm">
          <LockIcon size={32} />
          <h4 className="mt-2 text-lg font-bold">Premium Challenge</h4>
          <p className="mt-1 text-sm text-white/80">
            Upgrade to unlock this and other premium challenges
          </p>
          <button className="bg-primary hover:bg-primary-dark mt-4 cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-transform hover:-translate-y-1 active:scale-95">
            Upgrade Now
          </button>
        </div>
      )}
    </div>
  );
}
