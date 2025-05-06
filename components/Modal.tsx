'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog';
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
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {isOpen && (
          <DialogContent onEscapeKeyDown={onClose} onInteractOutside={onClose}>
            {title ? (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <DialogHeader className="mb-4 flex items-center justify-between">
                  <DialogTitle className="font-primary text-primary text-xl font-semibold dark:text-white">
                    {title}
                  </DialogTitle>
                  <div className="w-full border-t border-gray-200" />
                </DialogHeader>
              </motion.div>
            ) : (
              <div className="mb-4" />
            )}

            {children}
          </DialogContent>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
