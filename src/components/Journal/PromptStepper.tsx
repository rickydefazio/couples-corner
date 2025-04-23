import { Calendar, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type PromptStepperProps } from '@/components/Journal/types';
import { PROMPTS, RESEARCH } from '@/components/Journal/constants';
import { animations } from '@/components/Journal/animations';
import { StepperControls } from '@/components/Journal/StepperControls';

export const PromptStepper = ({
  step,
  direction,
  answers,
  year,
  onAnswer,
  onNext,
  onBack,
}: PromptStepperProps) => (
  <motion.div
    key="prompts"
    className="flex h-full flex-col"
    variants={animations.container}
    initial="hidden"
    animate="visible"
    exit="exit"
  >
    <div className="mb-4 flex items-center gap-2">
      <Calendar className="text-primary" size={20} />
      {/* TODO: Add year dynamically based on the start of relationship + milestone year */}
      <div className="font-secondary text-sm text-gray-600">2023</div>
    </div>

    <AnimatePresence mode="wait" initial={false} custom={direction}>
      <motion.div
        key={step}
        className="flex flex-1 flex-col justify-center"
        variants={animations.prompt}
        custom={direction}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <h3 className="font-secondary mb-4 text-xl leading-relaxed font-medium text-gray-500">
          {PROMPTS[step]}
        </h3>
        <textarea
          value={answers[step] || ''}
          onChange={(e) => onAnswer(e.target.value)}
          placeholder="Write your answer here..."
          className="focus:border-primary font-secondary mb-2 min-h-[150px] resize-none rounded-xl border border-red-100 bg-red-50 p-4 text-base leading-relaxed text-gray-700 shadow-inner transition-all outline-none placeholder:text-gray-400"
          autoFocus
        />
        <p className="font-secondary my-auto text-sm text-gray-500 sm:px-6 md:px-8 lg:px-10">
          <Quote className="mr-2 inline-block" size={16} />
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
