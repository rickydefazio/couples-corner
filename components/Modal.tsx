'use client';

import useScrollLock from '@/hooks/useScrollLock';
import { FocusTrap } from 'focus-trap-react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React from 'react';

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
  useScrollLock(isOpen);

  const modalVariants = {
    overlay: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.4, ease: 'easeOut' },
      },
      exit: {
        opacity: 0,
        transition: { duration: 0.3, ease: 'easeOut' },
      },
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          type: 'spring',
          stiffness: 80,
          damping: 10,
        },
      },
      exit: {
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.3, ease: 'easeOut' },
      },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { duration: 0.4, ease: 'easeOut' },
            },
            exit: {
              opacity: 0,
              transition: { duration: 0.3, ease: 'easeOut' },
            },
          }}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <FocusTrap
            active={isOpen}
            focusTrapOptions={{
              clickOutsideDeactivates: () => {
                onClose();
                return true;
              },
              escapeDeactivates: () => {
                onClose();
                return true;
              },
            }}
          >
            <motion.div
              className="relative w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-gray-800"
              variants={modalVariants.scaleIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{
                boxShadow: '0 10px 25px rgba(231, 76, 60, 0.15)',
              }}
            >
              <div className="mb-4 flex items-center justify-between">
                {title && (
                  <motion.h2
                    variants={{
                      hidden: { opacity: 0, y: -20 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.4 },
                      },
                      exit: {
                        opacity: 0,
                        y: -20,
                        transition: { duration: 0.3, ease: 'easeOut' },
                      },
                    }}
                    initial="hidden"
                    animate="visible"
                    className="font-primary text-xl font-semibold text-gray-900 dark:text-white"
                  >
                    {title}
                  </motion.h2>
                )}
                <button
                  onClick={onClose}
                  aria-expanded={isOpen}
                  className="hover:text-primary focus:ring-primary/50 absolute top-4 right-4 cursor-pointer rounded-full p-1 text-gray-500 hover:bg-red-50 focus:ring-2 focus:outline-none"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="mt-2">{children}</div>
            </motion.div>
          </FocusTrap>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
