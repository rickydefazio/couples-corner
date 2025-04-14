import React from 'react';

export default function FloatingHearts() {
  return (
    <div className="hearts-container pointer-events-none absolute top-0 left-0 h-full w-full overflow-hidden opacity-10">
      <div className="heart heart-1 h-8 w-8 sm:h-10 sm:w-10" />
      <div className="heart heart-2 h-8 w-8 sm:h-10 sm:w-10" />
      <div className="heart heart-3 h-8 w-8 sm:h-10 sm:w-10" />
      <div className="heart heart-4 h-8 w-8 sm:h-10 sm:w-10" />
    </div>
  );
}
