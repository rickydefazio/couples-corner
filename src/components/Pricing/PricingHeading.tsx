import React from 'react';
import AnimatedText from '@/components/AnimatedText';
import { motion } from 'framer-motion';

export default function PricingHeading() {
  return (
    <div className="text-center">
      <h1 className="font-primary text-primary py-4 text-5xl leading-normal font-medium md:text-6xl">
        <AnimatedText text="Choose Your Love Plan" />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="py-4 text-xl text-gray-500 italic"
      >
        &quot;Invest in your relationship journey&quot;
      </motion.p>
    </div>
  );
}
