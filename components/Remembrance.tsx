'use client';

import { CalendarHeart, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

// Types for our memory entries
interface MemoryEntry {
  type: 'Memory' | 'Anniversary';
  date: string;
  title: string;
  description: string;
  celebrationIdea: string;
  iconType: 'gift' | 'calendar';
}

const memory: MemoryEntry = {
  type: 'Memory',
  date: 'July 30, 2022',
  title: 'Our First Date',
  description:
    'We met at Barnes and Noble. Exploring the store together until we found a cozy corner to sit and talk. We decided to go to a local ice rink. We skated and laughed, and we knew we had to see each other again.',
  celebrationIdea:
    'Recreate your first date at the same bookstore and ice rink. Try to sit in the same spot and talk about your favorite memories from that night. Then go out and see who skates better now.',
  iconType: 'gift',
};

const IconSelector: React.FC<{ type: string }> = ({ type }) => {
  switch (type) {
    case 'gift':
      return <Gift className="text-primary h-6 w-6" />;
    case 'calendar':
    default:
      return <CalendarHeart className="text-primary h-6 w-6" />;
  }
};

// TODO: Should this component appear on the dashboard, or should it be a modal that appears when the user logs into their account and they have a memory to remember?
export default function Remembrance() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 py-12"
    >
      <div className="mx-auto w-full max-w-xl overflow-hidden rounded-lg border border-red-200 shadow-sm transition-all duration-300 hover:shadow-md">
        {/* Top section with gradient background */}
        <div className="relative bg-gradient-to-r from-red-50 to-red-50/50 p-6 pb-8">
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 transform">
            <div className="rounded-full border-2 border-red-100 bg-white p-2 shadow-sm">
              <IconSelector type={memory.iconType} />
            </div>
          </div>

          <div className="mb-3 flex items-start justify-between">
            <span className="text-primary bg-primary/10 rounded-full border-1 border-red-100 px-2 text-sm">
              {memory.type}
            </span>
            <span className="text-sm font-medium text-slate-500">
              {memory.date}
            </span>
          </div>

          <h3 className="font-primary mb-3 text-2xl text-slate-800">
            {memory.title}
          </h3>

          <p className="text-slate-600">{memory.description}</p>
        </div>

        {/* Bottom section */}
        <div className="bg-white p-6 pt-8">
          <div className="border-primary border-l-4 py-2 pl-4">
            <h4 className="mb-1 text-xs font-semibold text-slate-500 uppercase">
              CELEBRATION IDEA
            </h4>
            <p className="text-slate-700">{memory.celebrationIdea}</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
