'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export default function FAQ() {
  const faqItems = [
    {
      question: 'How do I switch between Free and Premium?',
      answer:
        'You can upgrade or downgrade at any time from your account settings page.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and Apple Pay.',
    },
    {
      question: 'Can I cancel my subscription at any time?',
      answer: 'Yes! You can cancel your Premium subscription at any time.',
    },
    {
      question: 'Is there a mobile app?',
      answer:
        'No, we are currently only available on desktop; however, the web application is fully responsive and works on all devices.',
    },
    {
      question: 'Do you offer refunds?',
      answer:
        'No, unfortunately we do not offer refunds. However, you can cancel your subscription at any time.',
    },
    {
      question: 'Do you offer any discounts?',
      answer:
        'Yes! We currently offer a 20% discount for the first year of a Premium subscription. This is automatically applied at checkout.',
    },
    {
      question: 'How do I report a bug?',
      answer:
        'You can report bugs through the "Help" section in the app or by emailing support@example.com with details about the issue and steps to reproduce it.',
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
        className="font-primary text-primary mb-6 text-center text-3xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Frequently Asked Questions
      </motion.h2>

      {faqItems.map((faq, index) => (
        <motion.div
          key={index}
          className="mb-4 border-b border-gray-200 pb-4"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.1 * index, duration: 0.4 }}
        >
          <motion.button
            className="flex w-full cursor-pointer items-center justify-between rounded-full px-4 py-2 text-left transition-all hover:bg-gray-50"
            onClick={() => toggleFAQ(index)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <h3 className="text-lg font-medium text-gray-700">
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
                className="mt-2 overflow-hidden text-gray-700"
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
