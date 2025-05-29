'use client';

import { MessageCircleQuestion } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export default function FAQ() {
  const faqItems = [
    {
      question: 'Can we use this on our mobile devices?',
      answer:
        'Yes! We are fully responsive and work on all devices (including mobile).',
    },
  ];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    if (openFaqIndex === index) {
      setOpenFaqIndex(null);
    } else {
      setOpenFaqIndex(index);
    }
  };

  return (
    <motion.section
      className="mx-auto mt-16 max-w-3xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h2
        className="mb-6 flex items-center justify-center text-center text-3xl text-shadow-md sm:text-4xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Frequently Asked
        <MessageCircleQuestion className="text-primary ml-2 h-8 w-8 sm:h-10 sm:w-10" />
      </motion.h2>

      {faqItems.map((faq, index) => (
        <motion.div
          key={index}
          className="mb-4 border-b border-slate-200 pb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.1 * index, duration: 0.4 }}
        >
          <motion.button
            className="flex w-full cursor-pointer items-center justify-between rounded-full px-4 py-2 text-left transition-all hover:bg-slate-50"
            onClick={() => toggleFAQ(index)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <h3 className="text-lg font-medium text-slate-700">
              {faq.question}
            </h3>
            <motion.span
              className="text-primary text-2xl"
              animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {openFaqIndex === index ? '−' : '+'}
            </motion.span>
          </motion.button>
          <AnimatePresence>
            {openFaqIndex === index && (
              <motion.div
                className="mt-2 overflow-hidden text-slate-700"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <p>{faq.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </motion.section>
  );
}
