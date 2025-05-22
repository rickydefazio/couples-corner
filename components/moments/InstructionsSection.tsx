import { motion } from 'motion/react';

export default function InstructionsSection({
  instructions,
}: {
  instructions: string[];
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
            when: 'beforeChildren',
          },
        },
      }}
    >
      <motion.h2
        className="font-writing mb-6 text-center text-2xl font-bold text-gray-900 sm:text-left sm:text-3xl"
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        }}
      >
        <span className="relative inline-block w-72 sm:w-86">
          Your Adventure Awaits
          <motion.span
            className="absolute -bottom-1 left-0 h-1 origin-left rounded-full bg-cyan-600"
            style={{ transform: 'rotate(-2deg)' }}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
        </span>
      </motion.h2>

      <motion.div
        className="space-y-4"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 },
          },
        }}
      >
        {instructions.map((instruction, index) => (
          <motion.div
            key={index}
            className="flex cursor-default items-center gap-4 rounded-xl border border-rose-100 bg-gradient-to-r from-rose-50 to-pink-50 p-4"
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.4,
                  type: 'spring',
                  stiffness: 100,
                },
              },
            }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-lg font-medium text-white shadow-sm"
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              {index + 1}
            </motion.div>
            <p className="pt-1 text-sm leading-relaxed text-gray-700 sm:text-base md:text-lg">
              {instruction}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
