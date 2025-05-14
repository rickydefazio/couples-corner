import { motion } from 'motion/react';

export default function InstructionsSection({
  instructions,
}: {
  instructions: string[];
}) {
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
          },
        },
      }}
    >
      <motion.h2
        className="font-primary text-primary mb-4 text-2xl tracking-wide"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        }}
      >
        Instructions
      </motion.h2>
      <motion.ol
        className="space-y-4"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 },
          },
        }}
      >
        {instructions.map((instruction, index) => (
          <motion.li
            key={index}
            className="flex items-start gap-x-3"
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
              className="bg-secondary flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white shadow-md text-shadow-sm"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              {index + 1}
            </motion.span>
            <p className="text-slate-600">{instruction}</p>
          </motion.li>
        ))}
      </motion.ol>
    </motion.div>
  );
}
