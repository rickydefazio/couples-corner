'use client';

import React, { useState } from 'react';

export default function PricingFAQ() {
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
    <div className="mx-auto mt-16 max-w-3xl">
      <h2
        className="font-primary text-primary mb-6 text-center text-3xl"
        style={{ fontFamily: 'cursive' }}
      >
        Frequently Asked Questions
      </h2>

      {faqItems.map((faq, index) => (
        <div key={index} className="mb-4 border-b border-gray-200 pb-4">
          <button
            className="flex w-full cursor-pointer items-center justify-between rounded-full px-4 py-2 text-left transition-all hover:bg-gray-50"
            onClick={() => toggleFAQ(index)}
          >
            <h3 className="text-lg font-medium text-gray-700">
              {faq.question}
            </h3>
            <span className="text-primary text-2xl">
              {openFaqIndex === index ? '−' : '+'}
            </span>
          </button>
          <div
            className={`mt-2 text-gray-600 ${
              openFaqIndex === index ? 'block' : 'hidden'
            }`}
          >
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
