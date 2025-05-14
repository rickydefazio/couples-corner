import { motion } from 'motion/react';

export default function RelationshipScienceSection({
  scienceFact,
  scienceSource,
}: {
  scienceFact: string;
  scienceSource: string;
}) {
  return (
    <motion.div
      className="border-secondary bg-secondary-lightest/10 rounded-lg border-l-4 p-6 shadow-md hover:shadow-lg"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={{
        hidden: { opacity: 0, x: -30 },
        visible: {
          opacity: 1,
          x: 0,
          transition: {
            duration: 0.6,
            type: 'spring',
            stiffness: 100,
          },
        },
      }}
    >
      <motion.h3
        className="text-secondary-dark mb-2 font-bold tracking-wide"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { delay: 0.2, duration: 0.3 },
          },
        }}
      >
        Relationship Science
      </motion.h3>
      <motion.p
        className="leading-relaxed text-slate-600"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { delay: 0.3, duration: 0.3 },
          },
        }}
      >
        {scienceFact}
      </motion.p>
      <motion.p
        className="mt-2 text-xs text-slate-500"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { delay: 0.4, duration: 0.3 },
          },
        }}
      >
        Source: {scienceSource}
      </motion.p>
    </motion.div>
  );
}
