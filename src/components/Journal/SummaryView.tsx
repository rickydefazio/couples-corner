import { motion } from 'framer-motion';
import { Pencil, Check } from 'lucide-react';

import { animations } from '@/components/Journal/animations';
import { type SummaryViewProps } from '@/components/Journal/types';

export const SummaryView = ({ year, onEdit, onClose }: SummaryViewProps) => (
  <motion.div
    key="summary"
    className="flex h-full flex-col items-center justify-between py-2"
    variants={animations.container}
    initial="hidden"
    animate="visible"
    exit="exit"
  >
    <motion.h3
      variants={animations.title}
      className="font-primary text-primary mb-4 text-xl font-medium sm:text-2xl"
    >
      Our Year in Review
    </motion.h3>
    <div className="scrollbar-thin scrollbar-thumb-red-200 scrollbar-track-red-50 mb-4 flex max-h-[calc(100%-120px)] w-full max-w-2xl flex-col gap-3 overflow-auto px-1 sm:max-h-[calc(100%-150px)] sm:gap-4 sm:px-2">
      <motion.p
        variants={animations.item}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
        className="border-primary rounded-lg border-l-4 bg-red-50 p-4 whitespace-pre-wrap shadow-sm"
      >
        This will be a summary of the answers you provided. This will be a
        summary of the answers you provided. This will be a summary of the
        answers you provided. This will be a summary of the answers you
        provided. This will be a summary of the answers you provided. This will
        be a summary of the answers you provided. This will be a summary of the
        answers you provided. This will be a summary of the answers you
        provided. This will be a summary of the answers you provided. This will
        be a summary of the answers you provided. This will be a summary of the
        answers you provided. This will be a summary of the answers you
        provided. This will be a summary of the answers you provided. This will
        be a summary of the answers you provided. This will be a summary of the
        answers you provided. This will be a summary of the answers you
        provided. This will be a summary of the answers you provided.
      </motion.p>
    </div>
    <motion.div
      variants={animations.action}
      className="mt-auto flex w-full justify-center gap-2 py-3"
    >
      <button
        className="font-secondary flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-200 px-4 py-2 transition hover:bg-gray-100"
        onClick={onEdit}
      >
        <Pencil size={16} />
        Edit
      </button>
      <button
        className="bg-primary font-secondary hover:bg-primary-dark flex transform cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-white transition hover:scale-105 active:scale-95"
        onClick={onClose}
      >
        <Check size={16} />
        Done
      </button>
    </motion.div>
    {/* TODO: Pull year from DB */}
    <motion.div
      variants={animations.footer}
      className="font-secondary mt-5 text-xs text-gray-500"
    >
      Memory log for <span className="font-medium">2023</span>
    </motion.div>
  </motion.div>
);
