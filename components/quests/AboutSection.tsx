import { motion } from 'motion/react';

export default function AboutSection({ about }: { about: string }) {
  return (
    <motion.div
      className="rounded-lg bg-slate-50 p-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            when: 'beforeChildren',
            staggerChildren: 0.2,
          },
        },
      }}
    >
      <motion.h2
        className="font-primary text-primary mb-3 text-2xl tracking-wide"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        About This Challenge
      </motion.h2>
      <motion.p
        className="leading-relaxed text-slate-600"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }}
      >
        {about}
      </motion.p>
    </motion.div>
  );
}
