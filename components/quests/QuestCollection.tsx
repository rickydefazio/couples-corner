'use client';

import QuestCard from '@/components/quests/QuestCard';

import { quests } from '@/data/quests';
import { motion } from 'motion/react';

export default function QuestCollection() {
  return (
    <motion.section
      className="my-16 grid grid-cols-1 justify-items-center gap-6 px-2 py-4 sm:grid-cols-2 lg:grid-cols-3"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {quests.map((quest) => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </motion.section>
  );
}
