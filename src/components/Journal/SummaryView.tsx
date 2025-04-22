import { Pencil, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { type SummaryViewProps } from "@/components/Journal/types";
import { PROMPT_LABELS } from "@/components/Journal/constants";
import { animations } from "@/components/Journal/animations";

export const SummaryView = ({
  answers,
  year,
  onEdit,
  onClose,
}: SummaryViewProps) => (
  <motion.div
    key="summary"
    className="flex h-full flex-col items-center justify-center"
    variants={animations.container}
    initial="hidden"
    animate="visible"
    exit="exit"
  >
    <motion.h3
      variants={animations.title}
      className="font-primary text-primary mb-5 text-2xl font-medium"
    >
      Our Year in Review
    </motion.h3>
    <div className="scrollbar-thin scrollbar-thumb-red-200 scrollbar-track-red-50 mb-5 flex max-h-[calc(100%-150px)] w-full max-w-2xl flex-col gap-4 overflow-auto p-2">
      {answers.map((ans, idx) => (
        <motion.div
          key={idx}
          variants={animations.item}
          initial="hidden"
          animate="visible"
          transition={{ delay: idx * 0.1 }}
          className="border-primary rounded-lg border-l-4 bg-red-50 p-4 shadow-sm"
        >
          <div className="font-secondary mb-1.5 text-sm font-medium text-red-600">
            {PROMPT_LABELS[idx]}
          </div>
          <div className="font-secondary text-base leading-relaxed text-gray-700">
            {ans}
          </div>
        </motion.div>
      ))}
    </div>
    <motion.div variants={animations.action} className="mt-4 flex gap-2">
      <button
        className="font-secondary flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-200 px-5 py-2.5 transition hover:bg-gray-100"
        onClick={onEdit}
      >
        <Pencil size={16} />
        Edit Answers
      </button>
      <button
        className="bg-primary font-secondary hover:bg-primary-dark flex transform cursor-pointer items-center gap-1.5 rounded-lg px-5 py-2.5 text-white transition hover:scale-105 active:scale-95"
        onClick={onClose}
      >
        <Check size={16} />
        Done
      </button>
    </motion.div>
    <motion.div
      variants={animations.footer}
      className="font-secondary mt-5 text-xs text-gray-500"
    >
      Memory log for <span className="font-medium">{year}</span>
    </motion.div>
  </motion.div>
);
