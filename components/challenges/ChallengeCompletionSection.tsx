import { CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ChallengeCompletionSection() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-4 pt-2"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            when: 'beforeChildren',
            staggerChildren: 0.2,
          },
        },
      }}
    >
      <motion.div
        className="flex flex-col gap-2"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }}
      >
        <motion.h2
          className="text-primary font-primary text-left text-2xl tracking-wide"
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
          }}
        >
          Challenge Completion
        </motion.h2>
        <motion.p
          className="leading-relaxed text-slate-600"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 0.1, duration: 0.3 } },
          }}
        >
          Complete this challenge together and share your experience with us.
          Your feedback helps us create better challenges!
        </motion.p>
      </motion.div>

      <motion.button
        className="my-2 flex w-fit cursor-pointer items-center rounded-full bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 font-bold text-white shadow-md hover:shadow-lg"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              delay: 0.3,
              duration: 0.5,
            },
          },
        }}
        whileHover={{
          scale: 1.05,
          transition: { duration: 0.2 },
        }}
        whileTap={{
          scale: 0.95,
          transition: { duration: 0.2 },
        }}
      >
        <CheckCircle className="mr-2 h-5 w-5" />
        Challenge Completed
      </motion.button>
    </motion.div>
  );
}
