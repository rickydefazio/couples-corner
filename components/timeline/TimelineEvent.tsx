'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { TimelineEventType } from '@/components/timeline/Timeline';
import { formatDate, getCategoryIcon } from './utils';

interface TimelineEventProps {
  event: TimelineEventType;
  index: number;
}

export const TimelineEvent = ({ event, index }: TimelineEventProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isEven = index % 2 === 0;

  const toggleEvent = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`relative mb-12 flex ${
        isEven ? 'md:justify-end' : 'md:justify-start'
      } flex-col justify-end md:flex-row`}
    >
      {/* Timeline Dot */}
      <div className="absolute top-4 left-1/2 -mt-1 -translate-x-1/2 md:top-16">
        <div className="bg-primary flex h-6 w-6 items-center justify-center rounded-full shadow-md">
          {getCategoryIcon(event.category)}
        </div>
      </div>

      {/* Event Card */}
      <div
        className={`relative top-8 w-full rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg md:top-16 md:w-5/12 ${
          isEven ? 'md:mr-8' : 'md:ml-8'
        } mt-4 md:mt-0`}
      >
        <div
          className="group cursor-pointer"
          onClick={toggleEvent}
          aria-expanded={isExpanded}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleEvent();
            }
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-primary group-hover:text-primary-dark text-xl font-bold transition-colors">
              {event.title}
            </h3>
            {isExpanded ? (
              <ChevronUp size={16} className="text-primary" />
            ) : (
              <ChevronDown size={16} className="text-primary" />
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">
            {formatDate(event.date)}
          </p>
        </div>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-3 border-t border-slate-100 pt-3"
            >
              <p className="text-slate-700">{event.description}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
