'use client';

import {
  Clock,
  Lightbulb,
  NotebookPen,
  Swords,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';

import Link from 'next/link';

type NavItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  color: string;
};

const navItems: NavItem[] = [
  {
    icon: <Zap size={24} />,
    title: 'Active Challenge',
    description: 'View your active challenge',
    href: '/challenges/1',
    color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
  },
  {
    icon: <Swords size={24} />,
    title: 'Challenges',
    description: 'Complete couple activities together',
    href: '/challenges',
    color:
      'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
  },
  {
    icon: <NotebookPen size={24} />,
    title: 'Journals',
    description: 'Record your special moments',
    href: '/journals',
    color:
      'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
  },
  {
    icon: <Clock size={24} />,
    title: 'Memories',
    description: 'Browse your favorite moments',
    href: '/memories',
    color:
      'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'Celebration Ideas',
    description: 'Get ideas for your next celebration',
    href: '/celebration-ideas',
    color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400',
  },
  {
    icon: <Users size={24} />,
    title: 'Share',
    description: 'Share moments with loved ones',
    href: '/share',
    color:
      'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400',
  },
];

export default function QuickNavGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {navItems.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Link href={item.href}>
            <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-slate-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600">
              <div className={`mb-4 w-fit rounded-lg p-3 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="mb-1 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
