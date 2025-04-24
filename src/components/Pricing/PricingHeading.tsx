import { motion } from 'motion/react';

import AnimatedText from '@/components/AnimatedText';

export default function PricingHeading() {
  return (
    <div className="text-center">
      <h1 className="font-primary text-primary py-4 text-5xl leading-normal font-medium md:text-6xl">
        <AnimatedText text="Choose Your Love Plan" />
      </h1>
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.4,
            },
          },
          exit: {
            opacity: 0,
            y: 20,
            transition: { duration: 0.3, ease: 'easeOut' },
          },
        }}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.4, delay: 0.2 }}
        className="py-4 text-xl text-gray-500 italic"
      >
        &quot;Invest in your relationship journey&quot;
      </motion.p>
    </div>
  );
}
