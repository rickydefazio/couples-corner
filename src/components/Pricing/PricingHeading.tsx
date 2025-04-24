import { motion } from 'framer-motion';

import AnimatedText from '@/components/AnimatedText';
import { DELAY, variants } from '@/utils/animation';

export default function PricingHeading() {
  return (
    <div className="text-center">
      <h1 className="font-primary text-primary py-4 text-5xl leading-normal font-medium md:text-6xl">
        <AnimatedText text="Choose Your Love Plan" />
      </h1>
      <motion.p
        variants={variants.fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.4, delay: DELAY.MEDIUM }}
        className="py-4 text-xl text-gray-500 italic"
      >
        &quot;Invest in your relationship journey&quot;
      </motion.p>
    </div>
  );
}
