import { motion } from 'motion/react';

export default function SupplySection({ supplies }: { supplies: string[] }) {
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
        What You&apos;ll Need
      </motion.h2>
      <motion.div
        className="flex flex-col space-y-3 sm:grid sm:grid-cols-2 sm:gap-3 sm:space-y-0"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
          },
        }}
      >
        {supplies.map((supply, index) => (
          <motion.div
            key={index}
            className="relative"
            variants={{
              hidden: { opacity: 0, x: index % 2 === 0 ? -20 : 20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.4, type: 'spring', stiffness: 100 },
              },
            }}
          >
            <label
              htmlFor={`supply-${index}`}
              className="flex cursor-pointer items-start rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md active:scale-95"
              aria-label={`Select ${supply}`}
            >
              <div className="relative h-5 w-5 flex-shrink-0">
                <input
                  type="checkbox"
                  id={`supply-${index}`}
                  className="peer checked:border-primary checked:bg-primary focus:ring-primary absolute h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 transition-colors duration-200 focus:ring-offset-0"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100">
                  ✓
                </span>
              </div>
              <span className="ml-3 leading-snug text-slate-700">{supply}</span>
            </label>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
