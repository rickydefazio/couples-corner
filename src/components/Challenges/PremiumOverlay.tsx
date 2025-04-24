import { Lock } from 'lucide-react';
import { motion } from 'motion/react';

export default function PremiumOverlay() {
  const container = {
    hidden: {
      opacity: 0,
      backdropFilter: 'blur(0px)',
    },
    show: {
      opacity: 1,
      backdropFilter: 'blur(8px)',
      transition: {
        duration: 0.3,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-slate-900/50 p-6 text-center text-white shadow-md backdrop-blur-sm hover:shadow-xl"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.div variants={item}>
        <Lock size={32} />
      </motion.div>
      <motion.h4 className="mt-2 text-lg font-bold" variants={item}>
        Premium Challenge
      </motion.h4>
      <motion.p className="mt-1 text-sm text-white/80" variants={item}>
        Upgrade to unlock this and other premium challenges
      </motion.p>
      <motion.button
        className="bg-primary hover:bg-primary-dark mt-4 cursor-pointer rounded-full px-4 py-2 text-sm font-bold"
        variants={item}
        whileHover={{
          scale: 1.05,
          y: -5,
          boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)',
        }}
        whileTap={{ scale: 0.95 }}
      >
        Upgrade Today
      </motion.button>
    </motion.div>
  );
}
