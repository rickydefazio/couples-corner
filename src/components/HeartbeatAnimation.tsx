import { motion } from 'framer-motion';
import Heart from '@/components/Heart';
import { EASE } from '@/utils/animation';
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
        ease: EASE.IN_OUT,
        repeat: Infinity,
        repeatDelay: 0.5,
      }}
    >
      <Heart />
    </motion.span>
  );
}
