'use client';

import { MessageCircleQuestion } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

const faqItems = [
  {
    question: 'What do we need to get started?',
    answer:
      'Create an account, enter both first names, and choose the date your relationship began. Your dashboard shows how long you’ve been together and how many days are left until your next anniversary.',
  },
  {
    question: 'How do we pick a date idea?',
    answer:
      'Open Featured for this month’s pick, or choose Browse to filter ideas by budget, duration, location, and time of day. Each Moment includes instructions and questions to talk through together.',
  },
  {
    question: 'When does the featured Moment change?',
    answer:
      'A new Moment appears in Featured on the first of each month (New York time). You can still find previous picks in the Core Collection under Browse.',
  },
  {
    question: 'Can we capture the same Moment twice?',
    answer:
      'Yes. Select Capture Moment each time you finish an activity. Every saved capture counts toward the Captured Moments total on your dashboard.',
  },
  {
    question: 'Can we use Couples Corner on a phone?',
    answer:
      'Yes. Open Couples Corner in your mobile browser. Go to Browse and tap Filter Moments to narrow down the list, then open a Moment to follow the steps on your phone.',
  },
];

export default function FAQ() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <motion.section
      className="relative mx-auto mt-16 max-w-3xl rounded-2xl bg-white/85 pt-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="mb-6 flex items-center justify-center gap-2 text-center text-3xl text-shadow-md sm:text-4xl">
        Frequently asked questions
        <MessageCircleQuestion
          aria-hidden="true"
          className="text-primary hidden h-10 w-10 shrink-0 sm:block"
        />
      </h2>
      {faqItems.map((faq, index) => {
        const isOpen = openFaqIndex === index;

        return (
          <div
            key={faq.question}
            className="mb-4 border-b border-slate-200 pb-4"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-4 py-2 text-left text-lg font-medium text-slate-700 transition-colors hover:bg-slate-50"
                onClick={() => setOpenFaqIndex(isOpen ? null : index)}
              >
                {faq.question}
                <span aria-hidden="true" className="text-primary text-2xl">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div id={`faq-answer-${index}`} aria-hidden={!isOpen}>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="overflow-hidden text-slate-700"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <p className="px-4 pt-2">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      })}
    </motion.section>
  );
}
