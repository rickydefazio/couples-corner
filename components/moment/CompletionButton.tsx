'use client';

import { CheckCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { RefObject } from 'react';

interface CompletionButtonProps {
  onComplete: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
  status: 'idle' | 'saving' | 'saved';
}

export default function CompletionButton({
  onComplete,
  buttonRef,
  status,
}: CompletionButtonProps) {
  const isCompleting = status !== 'idle';
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-4 pt-2"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            when: 'beforeChildren',
            staggerChildren: 0.2,
          },
        },
      }}
    >
      <motion.button
        ref={buttonRef}
        className="group relative my-2 flex w-fit cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-rose-400 via-pink-500 to-rose-500 px-8 py-4 font-bold text-white shadow-lg hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-75"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              delay: 0.3,
              duration: 0.5,
            },
          },
        }}
        whileHover={
          !isCompleting
            ? {
                scale: 1.05,
                transition: { duration: 0.2 },
              }
            : {}
        }
        whileTap={
          !isCompleting
            ? {
                scale: 0.95,
                transition: { duration: 0.2 },
              }
            : {}
        }
        onClick={onComplete}
        disabled={isCompleting}
      >
        <div className="relative z-10 flex items-center">
          <span className="relative" aria-live="polite">
            {status === 'saved'
              ? 'Moment saved!'
              : isCompleting
                ? 'Capturing...'
                : 'Capture Moment'}
            <motion.span
              className="absolute -bottom-1 left-0 h-0.5 bg-white/60"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.3 }}
            />
          </span>

          {status === 'saving' ? (
            <Loader2 className="ml-3 h-5 w-5 animate-spin" />
          ) : (
            <CheckCircle className="ml-3 h-5 w-5" />
          )}
        </div>
      </motion.button>
    </motion.div>
  );
}
