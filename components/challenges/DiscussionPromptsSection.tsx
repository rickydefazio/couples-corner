import { motion } from 'motion/react';

export default function DiscussionPromptsSection({
  discussionPrompts,
}: {
  discussionPrompts: string[];
}) {
  return (
    <motion.div
      className="rounded-lg bg-slate-50 p-4 sm:p-6"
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
        Discussion Prompts
      </motion.h2>
      <motion.ul
        className="space-y-3"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 },
          },
        }}
      >
        {discussionPrompts.map((prompt, index) => (
          <motion.li
            key={index}
            className="border-tertiary rounded-lg border-l-4 bg-white p-5 shadow-md hover:shadow-lg"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.4,
                  type: 'spring',
                  stiffness: 70,
                },
              },
            }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 },
            }}
          >
            <motion.p
              className="leading-relaxed text-slate-700 italic"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { delay: 0.1, duration: 0.3 },
                },
              }}
            >
              &quot;{prompt}&quot;
            </motion.p>
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
