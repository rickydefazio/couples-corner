import React from 'react';

interface FloatingHeartsProps {
  count?: number;
  className?: string;
  minSize?: number;
  maxSize?: number;
}

const FloatingHearts: React.FC<FloatingHeartsProps> = ({
  count = 12,
  className = '',
  minSize = 15,
  maxSize = 50,
}) => {
  const hearts = [...Array(count)].map((_, i) => {
    // Use different strides to scatter the hearts consistently across renders.
    const size =
      minSize + Math.floor((((i * 37 + 11) % 100) / 100) * (maxSize - minSize));
    const left = `${(i * 31 + 7) % 80}%`;
    const top = `${(i * 47 + 19) % 80}%`;
    const animationDelay = `${(i * 7) % 10}s`;
    const animationDuration = `${15 + ((i * 3) % 10)}s`;

    const colorVariation = i % 4;
    const colorClass = [
      'text-primary',
      'text-primary-dark',
      'text-red-100',
      'text-slate-400',
    ][colorVariation];

    return {
      id: i,
      size,
      left,
      top,
      animationDelay,
      animationDuration,
      colorClass,
    };
  });

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
    >
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="animate-float fixed"
          style={{
            left: heart.left,
            top: heart.top,
            width: heart.size,
            height: heart.size,
            animationDelay: heart.animationDelay,
            animationDuration: heart.animationDuration,
            opacity: 0.3,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`h-full w-full ${heart.colorClass}`}
            aria-hidden="true"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill="currentColor"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
