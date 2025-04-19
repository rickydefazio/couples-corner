import React from 'react';

interface BadgeProps {
  badge: {
    name: string;
    image: React.ReactNode;
  };
}

export default function BadgeDisplay({ badge }: BadgeProps) {
  return (
    <div className="my-auto flex flex-col items-center justify-center gap-2">
      <p className="text-md font-bold text-green-600">{badge.name}</p>
      <span className="rounded-full bg-blue-400 p-2">{badge.image}</span>
    </div>
  );
}
