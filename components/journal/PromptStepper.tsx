import { Calendar, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { animations, DirectionType } from '@/components/journal/animations';
import { PROMPTS, RESEARCH } from '@/components/journal/constants';
import { StepperControls } from '@/components/journal/StepperControls';

interface PromptStepperProps {
  step: number;
  direction: DirectionType;
  answers: string[];
  year: number;
  onAnswer: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export const PromptStepper = ({
  step,
  direction,
  answers,
  year,
  onAnswer,
  onNext,
  onBack,
}: PromptStepperProps) => {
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
          {/* TODO: Add year dynamically */}
          2023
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
          <textarea
            value={answers[step] || ''}
            onChange={(e) => onAnswer(e.target.value)}
            onKeyDown={handleNextOnKeyDown}
            placeholder="Write your answer here..."
            className="focus:border-primary mb-3 min-h-[120px] resize-none rounded-xl border border-red-100 bg-red-50 p-3 text-sm leading-relaxed text-slate-700 shadow-inner transition-all outline-none placeholder:text-slate-400 sm:min-h-[150px] sm:p-4 sm:text-base pointer-coarse:landscape:min-h-[100px] pointer-coarse:landscape:p-2 pointer-coarse:landscape:text-xs"
            autoFocus
          />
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
