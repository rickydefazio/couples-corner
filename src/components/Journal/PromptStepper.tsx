import { Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { type PromptStepperProps } from "@/components/Journal/types";
import { PROMPTS } from "@/components/Journal/constants";
import { animations } from "@/components/Journal/animations";
import { StepperControls } from "@/components/Journal/StepperControls";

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
      <div className="font-secondary text-sm text-gray-600">
        Highlights for <span className="font-semibold">{year}</span>
      </div>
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
        <h3 className="font-primary text-primary mb-4 text-xl leading-relaxed font-medium">
          {PROMPTS[step]}
        </h3>
        <textarea
          value={answers[step] || ''}
          onChange={(e) => onAnswer(e.target.value)}
          placeholder="Write your answer here..."
          className="focus:border-primary font-secondary mb-2 min-h-[150px] resize-none rounded-xl border border-red-100 bg-red-50 p-4 text-base leading-relaxed text-gray-700 shadow-inner transition-all outline-none placeholder:text-gray-400"
          autoFocus
        />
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
