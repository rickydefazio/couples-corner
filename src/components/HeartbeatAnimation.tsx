import { motion } from 'framer-motion';

import Heart from '@/components/Heart';
import { DURATION } from '@/utils/animation';

export default function HeartbeatAnimation() {
  return (
    <motion.span
      className="inline-block text-xl sm:text-2xl"
      whileInView={{
        scale: [1, 1.2, 1, 1.2, 1],
      }}
      transition={{
        duration: DURATION.VERY_SLOW,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatDelay: 0.5,
      }}
    >
      <Heart />
    </motion.span>
  );
}
