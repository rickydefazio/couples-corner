import { motion } from 'motion/react';

export default function BillingToggle({
  isYearly,
  setIsYearly,
}: {
  isYearly: boolean;
  setIsYearly: (isYearly: boolean) => void;
}) {
  return (
    <motion.div
      className="flex items-center justify-center py-10"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
          },
        },
        exit: {
          opacity: 0,
          y: 20,
          transition: { duration: 0.3, ease: 'easeOut' },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.4,
        ease: 'easeOut',
      }}
    >
      <motion.span
        className={!isYearly ? 'text-primary font-bold' : 'text-gray-700'}
        animate={{
          scale: !isYearly ? [1, 1.1, 1] : 1,
        }}
        transition={{
          duration: 0.4,
          ease: 'easeInOut',
        }}
      >
        Monthly
      </motion.span>
      <motion.button
        onClick={() => setIsYearly(!isYearly)}
        role="switch"
        aria-checked={isYearly}
        aria-label={`Switch to ${isYearly ? 'monthly' : 'yearly'} billing`}
        className="relative mx-3 inline-flex h-6 w-12 cursor-pointer items-center rounded-full bg-gray-200 hover:bg-gray-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <motion.span
          className="bg-primary border-primary-dark inline-block h-4 w-4 rounded-full border shadow-sm"
          animate={{
            x: isYearly ? 24 : 4,
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 20,
          }}
        ></motion.span>
      </motion.button>
      <motion.span
        className={isYearly ? 'text-primary font-bold' : 'text-gray-700'}
        animate={{
          scale: isYearly ? [1, 1.1, 1] : 1,
        }}
        transition={{
          duration: 0.4,
          ease: 'easeInOut',
        }}
      >
        Yearly{' '}
        <motion.span
          className="ml-1 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-600"
          animate={
            isYearly
              ? {
                  scale: [1, 1.15, 1],
                }
              : {}
          }
          transition={
            isYearly
              ? {
                  duration: 0.4,
                  ease: 'easeInOut',
                  delay: 0.1,
                }
              : {}
          }
        >
          Save 20%
        </motion.span>
      </motion.span>
    </motion.div>
  );
}
