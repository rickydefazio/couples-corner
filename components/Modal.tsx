'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <AnimatePresence>
        <DialogContent>
          {title ? (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <DialogHeader className="mb-4 flex items-center justify-between">
                <DialogTitle className="font-primary text-primary text-2xl font-semibold tracking-wide sm:text-3xl dark:text-white">
                  {title}
                </DialogTitle>
                <DialogDescription className="sr-only">Modal</DialogDescription>
                <div className="w-full border-t border-slate-200" />
              </DialogHeader>
            </motion.div>
          ) : (
            <DialogTitle className="sr-only">Modal</DialogTitle>
          )}
          {children}
        </DialogContent>
      </AnimatePresence>
    </Dialog>
  );
}
