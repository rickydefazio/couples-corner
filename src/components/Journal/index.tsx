'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback, useRef } from 'react';

import { animations } from '@/components/Journal/animations';
import { PROMPTS, START_YEAR } from '@/components/Journal/constants';
import { ModalHeader } from '@/components/Journal/ModalHeader';
import { PromptStepper } from '@/components/Journal/PromptStepper';
import { SummaryView } from '@/components/Journal/SummaryView';
import { type JournalProps } from '@/components/Journal/types';

export default function Journal({
  isOpen = false,
  selectedYear = null,
  onClose,
}: JournalProps) {
  const [open, setOpen] = useState(isOpen);
  const [answers, setAnswers] = useState<string[]>([]);
  const [year, setYear] = useState<number>(selectedYear || START_YEAR);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousBodyOverflowRef = useRef<string>('');

  // Update local state when props change
  useEffect(() => {
    setOpen(isOpen);
    if (isOpen) {
      setAnswers(Array(PROMPTS.length).fill(''));
      setCompleted(false);
      setStep(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (selectedYear) {
      setYear(selectedYear);
    }
  }, [selectedYear]);

  useEffect(() => {
    if (open) {
      // Save current body overflow style
      const originalOverflow = window.getComputedStyle(document.body).overflow;
      previousBodyOverflowRef.current = originalOverflow;

      // Apply scroll lock
      document.body.style.overflow = 'hidden';

      return () => {
        // Restore original overflow
        document.body.style.overflow = previousBodyOverflowRef.current;
      };
    }
  }, [open]);

  const closeJournal = useCallback(() => {
    setOpen(false);
    onClose?.();
  }, [onClose]);

  const handleAnswer = (val: string) => {
    setAnswers((prev) => {
      const copy = [...prev];
      copy[step] = val;
      return copy;
    });
  };

  const handleNext = () => {
    if (step === PROMPTS.length - 1) {
      setCompleted(true);
    } else {
      setDirection('next');
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setDirection('prev');
      setStep((s) => s - 1);
    }
  };

  const handleEdit = () => {
    setCompleted(false);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      closeJournal();
    }
  };

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        closeJournal();
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [closeJournal, open]);

  return (
    <AnimatePresence mode="wait">
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
          {/* Overlay */}
          <motion.div
            ref={overlayRef}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleOverlayClick}
            variants={animations.overlay}
            initial="hidden"
            animate="visible"
            exit="exit"
          />

          {/* Journal modal */}
          <motion.div
            className="relative h-auto w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl sm:max-h-[85vh]"
            variants={animations.modal}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ModalHeader year={year} onClose={closeJournal} />

            <div className="flex h-full flex-col p-3 sm:p-6 pointer-coarse:pointer-coarse:landscape:px-3 pointer-coarse:pointer-coarse:landscape:py-1">
              <AnimatePresence mode="wait">
                {!completed ? (
                  <PromptStepper
                    step={step}
                    direction={direction}
                    answers={answers}
                    year={year}
                    onAnswer={handleAnswer}
                    onNext={handleNext}
                    onBack={handleBack}
                  />
                ) : (
                  <SummaryView
                    year={year}
                    onEdit={handleEdit}
                    onClose={closeJournal}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
