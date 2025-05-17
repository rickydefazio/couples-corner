import { Calendar, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { animations, DirectionType } from '@/components/journals/animations';
import { StepperControls } from '@/components/journals/StepperControls';
import { useRelationship } from '@/contexts/RelationshipContext';
import { PROMPTS, RESEARCH } from '@/data/journal';
import { useState } from 'react';

interface PromptStepperProps {
  step: number;
  direction: DirectionType;
  answers: string[];
  onAnswer: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
  year: number;
}

export const PromptStepper = ({
  step,
  direction,
  answers,
  onAnswer,
  onNext,
  onBack,
  year,
}: PromptStepperProps) => {
  const { startDate } = useRelationship();
  const [charCount, setCharCount] = useState(0);

  const handleNextOnKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();

      if (answers[step]?.trim() !== '') {
        onNext();
      }
    }
  };

  return (
    <motion.div
      key="prompts"
      className="flex h-full flex-col"
      variants={animations.container}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="mb-3 flex items-center gap-2 pointer-coarse:landscape:mb-2">
        <Calendar className="text-primary" size={18} />
        <div className="text-xs text-slate-600 sm:text-sm">
          {/* TODO: Improve this */}
          {year === 1
            ? new Date(startDate).getFullYear()
            : new Date(startDate).getFullYear() + 1}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={step}
          className="mb-4 flex flex-1 flex-col justify-evenly"
          variants={animations.prompt}
          custom={direction}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <h3 className="mb-3 text-base leading-relaxed font-medium text-slate-600 sm:text-xl pointer-coarse:landscape:text-sm">
            {PROMPTS[step]}
          </h3>
          <div className="relative mb-3">
            <textarea
              value={answers[step] || ''}
              onChange={(e) => {
                onAnswer(e.target.value);
                setCharCount(e.target.value.length);
              }}
              onKeyDown={handleNextOnKeyDown}
              placeholder="Write your answer here..."
              className="font-writing focus:border-primary mb-0 min-h-30 w-full resize-none rounded-xl border border-red-100 bg-red-50 p-3 text-lg leading-snug text-slate-700 shadow-inner transition-all outline-none placeholder:text-slate-400 sm:min-h-80 sm:p-4 sm:text-2xl pointer-coarse:landscape:min-h-[100px] pointer-coarse:landscape:p-2"
              autoFocus
              maxLength={500}
            />
            <p className="pointer-events-none absolute right-3 bottom-2 bg-red-50 px-1 text-xs text-slate-500 sm:right-4 sm:bottom-3">
              {charCount} / 500
            </p>
          </div>
          <p className="px-2 text-xs text-slate-500 sm:px-4 sm:text-sm md:px-6 pointer-coarse:landscape:text-xs">
            <Quote className="mr-1 inline-block sm:mr-2" size={14} />
            {RESEARCH[step]}
          </p>
        </motion.div>
      </AnimatePresence>

      <StepperControls
        step={step}
        totalSteps={PROMPTS.length}
        canProgress={answers[step]?.trim() !== ''}
        onBack={onBack}
        onNext={onNext}
      />
    </motion.div>
  );
};
