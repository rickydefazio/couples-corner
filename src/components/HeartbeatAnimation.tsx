import { motion } from 'framer-motion';

import Heart from '@/components/Heart';

export default function HeartbeatAnimation() {
  return (
    <motion.span
      className="inline-block text-xl sm:text-2xl"
      whileInView={{
        scale: [1, 1.2, 1, 1.2, 1],
      }}
      transition={{
        duration: 0.8,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatDelay: 0.5,
      }}
    >
      <Heart />
    </motion.span>
  );
}
