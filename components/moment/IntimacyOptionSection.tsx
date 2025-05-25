import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { MomentType } from '@/data/coreCollection';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

interface IntimacyOptionSectionProps {
  intimacyOption?: MomentType['intimacyOption'];
}

export default function IntimacyOptionSection({
  intimacyOption,
}: IntimacyOptionSectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!intimacyOption) return null;

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-900/90 to-rose-800/90 shadow-lg"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            when: 'beforeChildren',
          },
        },
      }}
    >
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        {/* Header */}
        <CollapsibleTrigger asChild>
          <motion.div
            className="w-full cursor-pointer p-3 sm:p-4"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 via-rose-500 to-purple-500 shadow-md shadow-pink-500/20 sm:h-10 sm:w-10">
                  <Heart
                    className="h-4 w-4 text-white sm:h-5 sm:w-5"
                    fill="currentColor"
                  />
                </div>
                <div>
                  <motion.h3
                    className="font-medium text-rose-100"
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.3 },
                      },
                    }}
                  >
                    Make it More Intimate
                  </motion.h3>
                  <motion.p
                    className="text-xs text-pink-200/80 sm:text-sm"
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.3 },
                      },
                    }}
                  >
                    Optional romantic additions
                  </motion.p>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 sm:mt-0 sm:justify-end">
                <motion.div
                  className="flex items-center rounded-full bg-purple-800/50 px-2 py-1 sm:px-3"
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.3 },
                    },
                  }}
                >
                  <Sparkles className="mr-1 h-3 w-3 text-pink-300" />
                  <span className="text-xs font-medium text-pink-200">
                    After Dark
                  </span>
                </motion.div>
                <motion.div
                  className="text-pink-300"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </CollapsibleTrigger>

        {/* Expandable Content */}
        <AnimatePresence>
          {isOpen && (
            <CollapsibleContent forceMount>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  height: { duration: 0.3, ease: 'easeInOut' },
                  opacity: { duration: 0.2, ease: 'easeInOut' },
                }}
                className="overflow-hidden"
              >
                <div className="space-y-3 px-4 pb-4">
                  <p className="text-sm leading-relaxed text-pink-100/90">
                    {intimacyOption.description}
                  </p>

                  <div className="space-y-2">
                    {intimacyOption.additions.map((addition, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ delay: index * 0.1, duration: 0.3 }}
                        className="flex items-start gap-2 text-sm text-pink-200/90"
                      >
                        <span className="text-pink-400">↳</span>
                        <span>{addition}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-lg border border-purple-500/30 bg-purple-900/40 p-3 backdrop-blur-sm">
                    <p className="text-xs leading-relaxed text-pink-200/80 italic">
                      Remember: Choose a private, safe location and prioritize
                      comfort and consent.
                    </p>
                  </div>
                </div>
              </motion.div>
            </CollapsibleContent>
          )}
        </AnimatePresence>
      </Collapsible>
    </motion.div>
  );
}
