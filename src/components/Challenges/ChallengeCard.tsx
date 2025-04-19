'use client';

import React from 'react';
import Image from 'next/image';
import { CheckIcon, LockIcon } from '@/components/Icons';
import { Challenge } from './ChallengeCollection';
import { useCardFlip } from '@/hooks/useCardFlip';

interface ChallengeCardProps {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const { root, isFlipping, showDetails, handleFlip } = useCardFlip();

  const {
    title,
    description,
    tags,
    spice,
    image,
    completed,
    locked,
    isPremium,
    badge,
  } = challenge;

  const handleCardClick = () => {
    if (locked) return;
    handleFlip();
  };

  return (
    <div
      className={`relative h-[474px] w-full max-w-sm transition-transform duration-300 ease-in-out perspective-midrange hover:-translate-y-1 ${locked ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
    >
      <div
        ref={root}
        className="relative h-full w-full transition-transform duration-800 ease-in-out transform-3d"
      >
        {/* Front Side */}
        <div
          className={`absolute h-full w-full rotate-y-0 overflow-hidden rounded-xl bg-white shadow-md transition-all backface-hidden hover:shadow-lg ${showDetails ? 'z-0' : 'z-1'}`}
        >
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
                <p className="line-clamp-4 overflow-hidden text-sm text-gray-600">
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

            <div className="px-4 pb-4">
              <button
                onClick={handleCardClick}
                disabled={isFlipping}
                className="border-primary text-primary hover:bg-primary/5 w-full cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium active:scale-95 disabled:cursor-not-allowed"
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Back Side (Details View) */}
        <div
          className={`absolute h-full w-full rotate-y-180 overflow-hidden rounded-xl bg-white shadow-md transition-all backface-hidden hover:shadow-lg ${showDetails ? 'z-0' : 'z-1'}`}
        >
          <div className="flex h-full flex-col p-5">
            <div className="flex-1">
              <h3 className="font-primary text-primary mb-4 text-2xl">
                {title}
              </h3>
              <p className="mb-6 line-clamp-5 text-gray-600">{description}</p>

              <div className="mb-4">
                <h4 className="font-bold text-gray-700">What to expect:</h4>
                <ul className="my-2 space-y-2 text-sm text-gray-600">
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

                {/* TODO: Build badge system */}
                {badge && (
                  <div className="flex flex-col items-center justify-center gap-2 py-2">
                    <p className="text-md font-bold text-green-600">
                      {badge?.name}
                    </p>
                    <span className="rounded-full bg-blue-400 p-2">
                      {badge?.image}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCardClick}
                disabled={isFlipping}
                className="border-primary text-primary hover:bg-primary/5 flex-1 cursor-pointer rounded-full border font-bold active:scale-95 disabled:cursor-not-allowed"
              >
                Back
              </button>
              <button className="bg-primary hover:bg-primary-dark flex-1 cursor-pointer rounded-full font-bold text-white transition active:scale-95">
                Select
              </button>
            </div>
          </div>
        </div>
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
            Upgrade Today
          </button>
        </div>
      )}
    </div>
  );
}
