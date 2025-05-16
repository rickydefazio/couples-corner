import { ChallengeType } from '@/data/challenges';
import { motion } from 'motion/react';

interface SpicyOptionSectionProps {
  spicyOption?: ChallengeType['spicyOption'];
}

export default function SpicyOptionSection({
  spicyOption,
}: SpicyOptionSectionProps) {
  if (!spicyOption) return null;

  return (
    <motion.div
      className="relative rounded-lg bg-gradient-to-br from-purple-900 to-indigo-900 p-6 text-white shadow-lg"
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
          },
        },
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.1,
          duration: 0.4,
          type: 'spring',
          stiffness: 200,
        }}
        className="absolute -top-3 -right-2 rounded-full bg-pink-500 px-3 py-1 text-xs font-bold text-white shadow-md"
      >
        Optional
      </motion.div>

      <motion.div
        className="mb-4"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        }}
      >
        <motion.h3
          className="font-special text-5xl font-bold text-pink-300"
          variants={{
            hidden: { opacity: 0, scale: 0.95 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
          }}
        >
          When Romance Meets Desire
        </motion.h3>
      </motion.div>

      <motion.p
        className="mb-5 text-purple-100"
        variants={{
          hidden: { opacity: 0, y: 15 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, delay: 0.1 },
          },
        }}
      >
        {spicyOption.description}
      </motion.p>

      <motion.div
        className="mb-5"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
          },
        }}
      >
        <motion.h4
          className="mb-2 font-semibold text-pink-300"
          variants={{
            hidden: { opacity: 0, y: 5 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
          }}
        >
          Spicy Suggestions:
        </motion.h4>
        <motion.ul className="space-y-2">
          {spicyOption.additions.map((addition, index) => (
            <motion.li
              key={index}
              className="flex items-start"
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: 0.4,
                    type: 'spring',
                    stiffness: 50,
                  },
                },
              }}
            >
              <motion.span
                className="mr-2 text-pink-400"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
                viewport={{ once: true }}
              >
                ↳
              </motion.span>
              <span>{addition}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.div
        className="rounded-md bg-purple-950/50 p-3 text-sm text-purple-100 italic"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.4,
              delay: 0.4,
            },
          },
        }}
      >
        <p>{spicyOption.note}</p>
      </motion.div>
    </motion.div>
  );
}
