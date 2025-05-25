'use client';

import { motion } from 'motion/react';

export default function Divider() {
  return (
    <motion.div
      className="relative my-12 py-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="border-primary-lighter w-11/12 border-t" />
      </div>
      <div className="relative flex justify-center">
        <span className="border-primary-lighter rounded-full border-1 bg-white p-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            aria-hidden="true"
            className="text-red-500"
          >
            <defs>
              <linearGradient
                id="dividerHeartGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#e74c3c" />
                <stop offset="100%" stopColor="#c0392b" />
              </linearGradient>
            </defs>
            <path
              fill="url(#dividerHeartGradient)"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </span>
      </div>
    </motion.div>
  );
}
