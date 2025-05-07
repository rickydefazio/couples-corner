'use client';

import { BookOpen, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';

import { PROMPTS, START_YEAR } from '@/components/journal/constants';
import { PromptStepper } from '@/components/journal/PromptStepper';
import { SummaryView } from '@/components/journal/SummaryView';

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

interface JournalProps {
  isOpen?: boolean;
  selectedYear?: number | null;
  onClose?: () => void;
}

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

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) closeJournal();
      }}
    >
      <DialogContent
        className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 h-auto max-w-3xl overflow-y-auto rounded-2xl border-none bg-white p-0 shadow-2xl duration-200 sm:max-h-[85vh] sm:max-w-3xl"
        hideDefaultCloseButton={true}
      >
        {/* Custom Header */}
        <div className="bg-primary flex items-center justify-between p-3 shadow-sm sm:p-5 pointer-coarse:landscape:px-3 pointer-coarse:landscape:py-1">
          <DialogTitle className="flex items-center gap-2 text-lg font-medium text-white text-shadow-md sm:gap-3 sm:text-xl pointer-coarse:landscape:text-sm">
            <BookOpen className="text-white" size={18} />
            Highlights from Year {year}
          </DialogTitle>

          <DialogClose className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground cursor-pointer rounded-full bg-white/10 p-2 text-white opacity-70 transition-[opacity,colors] hover:bg-white/20 hover:opacity-100 hover:outline-1 hover:outline-white focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4">
            <X size={18} />
          </DialogClose>
        </div>
        <div className="flex h-full flex-col p-3 sm:px-6 pointer-coarse:pointer-coarse:landscape:px-3 pointer-coarse:pointer-coarse:landscape:py-1">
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
      </DialogContent>
    </Dialog>
  );
}
