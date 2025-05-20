import DynamicIcon from '@/components/DynamicIcon';
import { Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function KeyInformationSection({
  description,
  duration,
  difficulty,
}: {
  description: string;
  duration: string;
  difficulty: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
      }}
    >
      <motion.p
        className="mb-8 flex items-start gap-2 text-lg leading-relaxed text-slate-700 italic"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        }}
      >
        <span className="flex h-7.5 shrink-0 items-center">
          <Quote />
        </span>
        {description}
      </motion.p>
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.2 },
          },
        }}
      >
        <motion.div
          className="flex items-center rounded-lg border border-slate-100 bg-slate-50 p-4 hover:bg-slate-100"
          variants={{
            hidden: { opacity: 0, x: -20 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
          }}
        >
          <DynamicIcon name="Clock" className="text-primary" />
          <p className="ml-2 font-bold text-slate-700">
            Estimated Duration: {duration}
          </p>
        </motion.div>
        <motion.div
          className="flex items-center rounded-lg border border-slate-100 bg-slate-50 p-4 hover:bg-slate-100"
          variants={{
            hidden: { opacity: 0, x: 20 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
          }}
        >
          <DynamicIcon name="BarChart" className="text-primary" />
          <p className="ml-2 font-bold text-slate-700">
            Difficulty: {difficulty}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
