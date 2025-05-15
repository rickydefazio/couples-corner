'use client';

import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';

import { Icon } from '@/components/Icon';

import { Collapsible, CollapsibleTrigger } from '@/components/ui/collapsible';
import { TimelineEventType } from '@/data/timeline';
import { cn, formatDate, mapCategoryToIconName } from '@/lib/utils';
import { AnimatePresence, motion } from 'motion/react';

interface TimelineEventProps {
  event: TimelineEventType;
  index: number;
  isNew?: boolean;
}

export const TimelineEvent = ({
  event,
  index,
  isNew = false,
}: TimelineEventProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <div className="relative mb-6 sm:mb-8 md:mb-10">
      {/* Timeline Event Dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
          delay: isNew ? 0.2 : 0,
        }}
        className="bg-primary-dark absolute top-11 h-4 w-4 -translate-x-1/2 rounded-full shadow-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: isNew ? 0.95 : 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.5,
          delay: isNew ? 0.3 : 0,
          type: 'spring',
          stiffness: isNew ? 400 : 300,
          damping: 20,
        }}
        className={`top-11 flex w-full items-center ${
          isEven ? 'md:justify-end' : 'md:justify-start'
        } relative`}
      >
        <Collapsible
          open={isOpen}
          onOpenChange={setIsOpen}
          className={cn(
            'ml-6 w-full overflow-hidden rounded-xl border shadow-sm transition-all duration-300 sm:ml-8 md:ml-10 md:w-[85%]',
            isOpen ? 'shadow-md' : '',
            'bg-primary-light/30 border-primary',
            isEven ? 'md:mr-10 md:ml-0' : ''
          )}
        >
          <div
            className={cn(
              'relative flex items-center justify-between p-4 sm:p-5',
              isOpen ? 'border-primary/20 border-b' : ''
            )}
          >
            <div className="flex items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mr-3 rounded-full bg-white p-2.5 shadow-sm sm:mr-4"
              >
                <Icon name={mapCategoryToIconName(event.category)} size={20} />
              </motion.div>
              <div>
                <h3 className="font-writing text-shadow-primary-dark text-lg font-bold sm:text-xl md:text-2xl">
                  {event.title}
                </h3>
                <p className="text-xs text-slate-600 sm:text-sm md:text-base">
                  {formatDate(event.date)}
                </p>
              </div>
            </div>
            <div className="isolate flex items-center gap-2">
              <CollapsibleTrigger className="cursor-pointer rounded-full p-1.5 hover:bg-white/20">
                <span className="absolute inset-0" />
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {isOpen ? (
                    <ChevronUp className="text-primary h-4 w-4 sm:h-5 sm:w-5" />
                  ) : (
                    <ChevronDown className="text-primary h-4 w-4 sm:h-5 sm:w-5" />
                  )}
                </motion.div>
              </CollapsibleTrigger>
              <button
                className="z-10 cursor-pointer rounded-full p-1.5 text-black transition-colors hover:bg-white/50"
                aria-label="Remove event"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="content"
                initial={{ opacity: 0, height: 0 }}
                animate={{
                  opacity: 1,
                  height: 'auto',
                  transition: {
                    height: {
                      duration: 0.3,
                    },
                    opacity: {
                      duration: 0.25,
                      delay: 0.05,
                    },
                  },
                }}
                exit={{
                  opacity: 0,
                  height: 0,
                  transition: {
                    height: {
                      duration: 0.3,
                    },
                    opacity: {
                      duration: 0.25,
                    },
                  },
                }}
                className="overflow-hidden bg-white/80 backdrop-blur-sm"
              >
                <div className="p-4 sm:p-5">
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base md:text-lg">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Collapsible>
      </motion.div>
    </div>
  );
};
