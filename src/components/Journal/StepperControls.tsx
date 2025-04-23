import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { type StepperControlsProps } from '@/components/Journal/types';

export const StepperControls = ({
  step,
  totalSteps,
  canProgress,
  onBack,
  onNext,
}: StepperControlsProps) => (
  <div className="sticky right-0 bottom-0 left-0 flex items-center justify-between bg-white py-3">
    <button
      className={`font-secondary flex transform items-center gap-1 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:text-base pointer-coarse:landscape:text-xs ${
        step === 0 ? 'cursor-not-allowed' : 'cursor-pointer'
      }`}
      onClick={onBack}
      disabled={step === 0}
    >
      <ArrowLeft size={14} />
      Back
    </button>

    <div className="flex gap-2">
      {Array.from({ length: totalSteps }).map((_, idx) => (
        <motion.span
          key={idx}
          className="block h-2.5 w-2.5 rounded-full"
          animate={{
            scale: idx === step ? 1 : 0.8,
            backgroundColor: idx <= step ? 'var(--primary-color)' : '#FECACA',
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={
            {
              '--primary-color': '#E74C3C',
              '--primary-light-color': '#FECACA',
            } as React.CSSProperties
          }
          aria-label={idx === step ? 'Current step' : undefined}
        />
      ))}
    </div>

    <button
      className={`font-secondary flex transform items-center gap-1 rounded-lg px-4 py-2 text-sm transition sm:text-base pointer-coarse:landscape:text-xs ${
        !canProgress
          ? 'cursor-not-allowed bg-red-100 text-gray-400'
          : 'bg-primary hover:bg-primary-dark cursor-pointer text-white hover:scale-105 active:scale-95'
      }`}
      onClick={onNext}
      disabled={!canProgress}
    >
      {step === totalSteps - 1 ? (
        <>
          Finish
          <Check size={16} />
        </>
      ) : (
        <>
          Next
          <ArrowRight size={16} />
        </>
      )}
    </button>
  </div>
);
