'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
};

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousBodyOverflowRef = useRef<string>('');

  // Handle click outside modal content
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  // Handle escape key press
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose],
  );

  // Manage body scroll lock and keyboard events
  useEffect(() => {
    if (isOpen) {
      // Save current body overflow style
      const originalOverflow = window.getComputedStyle(document.body).overflow;
      previousBodyOverflowRef.current = originalOverflow;

      // Apply scroll lock with style update via React ref
      document.body.style.overflow = 'hidden';

      // Add event listener for escape key
      window.addEventListener('keydown', handleKeyDown);

      // Cleanup function that runs when component unmounts or when isOpen changes
      return () => {
        // Restore original overflow
        document.body.style.overflow = previousBodyOverflowRef.current;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleOverlayClick}
        >
          <motion.div
            className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-gray-800"
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{
              type: 'spring',
              damping: 25,
              stiffness: 300,
            }}
            style={{
              boxShadow: '0 10px 25px rgba(231, 76, 60, 0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              {title && (
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="font-primary text-xl font-semibold text-gray-900 dark:text-white"
                >
                  {title}
                </motion.h2>
              )}
              <button
                onClick={onClose}
                className="hover:text-primary focus:ring-primary/50 absolute top-4 right-4 cursor-pointer rounded-full p-1 text-gray-500 hover:bg-red-50 focus:ring-2 focus:outline-none"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mt-2">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
