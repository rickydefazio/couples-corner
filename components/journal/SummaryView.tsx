import { Check, Pencil } from 'lucide-react';
import { motion } from 'motion/react';

import { animations } from '@/components/journal/animations';

interface SummaryViewProps {
  year: number;
  onEdit: () => void;
  onClose: () => void;
}

export const SummaryView = ({ year, onEdit, onClose }: SummaryViewProps) => (
  <motion.div
    key="summary"
    className="flex flex-col items-center justify-between p-4 sm:py-6"
    variants={animations.container}
    initial="hidden"
    animate="visible"
    exit="exit"
  >
    <motion.h3
      variants={animations.title}
      className="font-primary text-primary mb-3 text-2xl font-medium sm:mb-4"
    >
      Our Year in Review
    </motion.h3>
    <div className="w-full max-w-2xl">
      <div className="scrollbar-thin scrollbar-thumb-red-200 scrollbar-track-red-50 max-h-[60vh] overflow-y-auto sm:max-h-[70vh]">
        <motion.p
          variants={animations.item}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
          className="border-primary rounded-lg border-l-4 bg-red-50 p-3 whitespace-pre-wrap shadow-sm sm:p-4"
        >
          This will be a summary of the answers you provided. This will be a
          summary of the answers you provided. This will be a summary of the
          answers you provided. This will be a summary of the answers you
          provided. This will be a summary of the answers you provided. This
          will be a summary of the answers you provided. This will be a summary
          of the answers you provided. This will be a summary of the answers you
          provided. This will be a summary of the answers you provided. This
          will be a summary of the answers you provided. This will be a summary
          of the answers you provided. This will be a summary of the answers you
          provided. This will be a summary of the answers you provided. This
          will be a summary of the answers you provided. This will be a summary
          of the answers you provided. This will be a summary of the answers you
          provided. This will be a summary of the answers you provided.
        </motion.p>
      </div>
    </div>
    <motion.div
      variants={animations.action}
      className="mt-4 flex w-full justify-center gap-2 sm:mt-6"
    >
      <button
        className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 transition hover:bg-slate-100 sm:px-4 sm:py-2"
        onClick={onEdit}
      >
        <Pencil size={16} />
        Edit
      </button>
      <button
        className="bg-primary hover:bg-primary-dark flex transform cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-white transition hover:scale-105 active:scale-95 sm:px-4 sm:py-2"
        onClick={onClose}
      >
        <Check size={16} />
        Done
      </button>
    </motion.div>
    <motion.div
      variants={animations.footer}
      className="mt-3 text-xs text-slate-500 sm:mt-4"
    >
      Memory log for <span className="font-medium">2023</span>
    </motion.div>
  </motion.div>
);
