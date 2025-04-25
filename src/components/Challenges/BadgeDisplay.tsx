import React from 'react';

interface BadgeProps {
  badge: {
    name: string;
    image: React.ReactNode;
  };
}

export default function BadgeDisplay({ badge }: BadgeProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <p className="text-md text-primary font-secondary font-bold">
        {badge.name}
      </p>

      <span className="animate-pulse rounded-full border-2 border-black bg-green-500/90 p-1">
        {badge.image}
      </span>
    </div>
  );
}
