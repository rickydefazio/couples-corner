import React from 'react';
import { type Challenge } from '@/components/Challenges/ChallengeCollection';
import BadgeDisplay from "@/components/Challenges/BadgeDisplay";
import ExpectationsList from "@/components/Challenges/ExpectationList";

interface CardBackProps {
  challenge: Challenge;
  showDetails: boolean;
  isFlipping: boolean;
  onCardClick: () => void;
}

export default function CardBack({
  challenge,
  showDetails,
  isFlipping,
  onCardClick,
}: CardBackProps) {
  const { title, description, badge, expectations } = challenge;

  return (
    <div
      className={`absolute h-full w-full rotate-y-180 overflow-hidden rounded-xl bg-white shadow-md transition-all backface-hidden hover:shadow-lg ${showDetails ? 'z-0' : 'z-1'}`}
    >
      <div className="flex h-full flex-col p-5">
        <div className="flex flex-1 flex-col">
          <h3 className="font-primary text-primary mb-4 text-2xl">{title}</h3>
          <p className="mb-6 line-clamp-5 text-gray-600">{description}</p>

          <ExpectationsList expectations={expectations} />

          {badge && <BadgeDisplay badge={badge} />}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCardClick}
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
  );
}
