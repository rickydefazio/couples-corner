import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function BenefitsSection({ benefits }: { benefits: string[] }) {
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
            staggerChildren: 0.1,
          },
        },
      }}
    >
      <motion.h2
        className="font-primary text-primary mb-4 text-2xl tracking-wide"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0 },
        }}
      >
        Relationship Benefits
      </motion.h2>
      <motion.div
        className="grid grid-cols-1 gap-3 md:grid-cols-2"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
          },
        }}
      >
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            className="flex cursor-default items-start"
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: {
                opacity: 1,
                scale: 1,
                transition: {
                  duration: 0.3,
                  type: 'spring',
                  stiffness: 100,
                },
              },
            }}
          >
            <span className="flex h-6 items-center">
              <Heart
                size={16}
                fill="currentColor"
                className="text-secondary mr-2"
              />
            </span>
            <span className="line-clamp-2 text-slate-700">{benefit}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
