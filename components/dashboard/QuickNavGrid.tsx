'use client';

import { MapPlus, MessageCircle, Zap } from 'lucide-react';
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
    title: 'Active Moment',
    description: 'View your currently active moment',
    href: '/browse/core/1', // TODO: Should be dynamic
    color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
  },
  {
    icon: <MapPlus size={24} />,
    title: 'Featured Moment',
    description: "View this month's featured moment",
    href: '/featured',
    color:
      'bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400',
  },
  {
    icon: <MessageCircle size={24} />,
    title: 'Feedback',
    description: 'Leave us feedback',
    href: '/feedback',
    color:
      'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400',
  },
];

export default function QuickNavGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
