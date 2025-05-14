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
        className="flex flex-wrap gap-3"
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
            className="bg-primary-lightest/70 group flex cursor-default items-center rounded-full border border-slate-100 px-4 py-2 shadow-sm hover:shadow-md"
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
            <div className="flex items-center">
              <Heart className="mr-2 h-4 w-4" />
              <span className="text-slate-700">{benefit}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
