import { motion } from 'framer-motion';
import Heart from '@/components/Heart';

export default function HeartbeatAnimation() {
  return (
    <motion.span
      className="inline-block text-xl sm:text-2xl"
      whileInView={{
        scale: [1, 1.25, 1.1, 1.3, 1],
      }}
      transition={{
        duration: 1.4,
        times: [0, 0.14, 0.28, 0.42, 1],
        ease: ['easeIn', 'easeOut', 'easeIn', 'easeInOut'],
        repeat: Infinity,
        repeatDelay: 0.7,
        type: 'tween',
      }}
    >
      <Heart />
    </motion.span>
  );
}
