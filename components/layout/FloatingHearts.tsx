import React from 'react';

interface FloatingHeartsProps {
  count?: number;
  className?: string;
  minSize?: number;
  maxSize?: number;
}

const FloatHearts: React.FC<FloatingHeartsProps> = ({
  count = 8,
  className = '',
  minSize = 15,
  maxSize = 40,
}) => {
  const hearts = [...Array(count)].map((_, i) => {
    const size = Math.floor(Math.random() * (maxSize - minSize)) + minSize;
    const left = `${Math.floor(Math.random() * 100)}%`;
    const top = `${Math.floor(Math.random() * 100)}%`;
    const animationDelay = `${Math.floor(Math.random() * 10)}s`;
    const animationDuration = `${Math.floor(Math.random() * 10) + 15}s`;

    const colorVariation = i % 4;
    const colorClass = [
      'text-primary',
      'text-primary-dark',
      'text-red-100',
      'text-gray-400',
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
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-hidden ${className}`}
    >
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="animate-float absolute"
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

export default FloatHearts;
