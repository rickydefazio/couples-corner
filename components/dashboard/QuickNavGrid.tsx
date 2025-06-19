'use client';

import { Folder, MapPlus, MessageCircle, MountainSnow } from 'lucide-react';
import { motion } from 'motion/react';

import { CoupleContextData } from '@/contexts/CoupleContext';
import Link from 'next/link';

export default function QuickNavGrid({
  coupleContext,
}: {
  coupleContext: CoupleContextData;
}) {
  const navItems = [
    {
      color: 'bg-blue-50 text-blue-600',
      ...(coupleContext.hasCoreCollection
        ? {
            icon: <MountainSnow size={24} />,
            title: 'Core Collection',
            description: 'View moments from your core collection',
            href: '/browse/core',
          }
        : {
            icon: <Folder size={24} />,
            title: 'Explore Collections',
            description: 'View all collections',
            href: '/browse',
          }),
    },
    {
      icon: <MapPlus size={24} />,
      title: 'Featured Moment',
      description: "View this month's featured moment",
      href: '/featured',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'Feedback',
      description: 'Leave us feedback',
      href: '/feedback',
      color: 'bg-green-50 text-green-600',
    },
  ];

  return (
    <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-3">
      {navItems.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Link href={item.href}>
            <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-slate-300 hover:shadow-md">
              <div className={`mb-4 w-fit rounded-lg p-3 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="mb-1 text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-slate-500">{item.description}</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
