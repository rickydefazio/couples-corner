import React from 'react';
import Image from 'next/image';

import { Check } from 'lucide-react';
import { Challenge } from '@/components/Challenges/ChallengeCollection';
import TagList from "@/components/Challenges/TagList";

interface CardFrontProps {
  challenge: Challenge;
  showDetails: boolean;
  isFlipping: boolean;
  onCardClick: () => void;
}

export default function CardFront({
  challenge,
  showDetails,
  isFlipping,
  onCardClick,
}: CardFrontProps) {
  const { title, description, tags, spice, image, completed, isPremium } =
    challenge;

  return (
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
              <Check size={16} />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <h3 className="font-primary text-primary mb-2 text-xl">{title}</h3>
            <p className="line-clamp-4 overflow-hidden text-sm text-gray-600">
              {description}
            </p>
          </div>

          <TagList tags={tags} />
        </div>

        <div className="px-4 pb-4">
          <button
            onClick={onCardClick}
            disabled={isFlipping}
            className="border-primary text-primary hover:bg-primary/5 w-full cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold active:scale-95 disabled:cursor-not-allowed"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
