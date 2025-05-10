import { motion } from 'motion/react';
import Link from 'next/link';

interface Feature {
  text: string;
}

interface PricingTierCardProps {
  title: string;
  price: string;
  description: string;
  features: Feature[];
  buttonText: string;
  isPremium?: boolean;
  isYearly?: boolean;
  index?: number;
}

export default function PricingTierCard({
  title,
  price,
  description,
  features,
  buttonText,
  isPremium = false,
  isYearly = false,
  index = 0,
}: PricingTierCardProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.4,
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={`relative flex max-w-[473px] flex-1 flex-col rounded-xl p-6 text-left shadow-md md:p-8 ${
        isPremium
          ? 'border-primary to-primary/10 border-2 bg-gradient-to-br from-white'
          : 'border border-slate-200 hover:border-slate-300'
      } `}
    >
      {isPremium && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.1,
            duration: 0.4,
            type: 'spring',
            stiffness: 200,
          }}
          className="bg-primary absolute -top-3 -right-2 rounded-full px-3 py-1 text-xs font-bold text-white shadow-md"
        >
          {isYearly ? 'Best Value' : 'Most Popular'}
        </motion.div>
      )}
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className={`mb-3 text-2xl font-bold ${
          isPremium ? 'text-primary' : 'text-slate-800'
        }`}
      >
        {title}
      </motion.h3>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="mb-3"
      >
        <span
          className={`text-3xl font-bold ${isPremium ? 'text-primary' : 'text-slate-800'}`}
        >
          {price}
        </span>
        {isPremium && (
          <>
            <span className="ml-1 text-sm text-slate-700">/month</span>
            {isYearly && (
              <span className="ml-1.5 inline-block text-sm font-medium text-emerald-600">
                ($47.99 billed annually)
              </span>
            )}
          </>
        )}
        {isPremium && (
          <p className="mt-1 text-xs text-black italic opacity-75">
            Less than the cost of a coffee date
          </p>
        )}
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="mb-6 font-medium text-slate-700"
      >
        {description}
      </motion.p>

      <div className="mb-8 flex-grow">
        <ul className="space-y-3">
          {features.map((feature, idx) => (
            <motion.li
              key={idx}
              className="flex items-start gap-3"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.2 + idx * 0.05,
              }}
            >
              <span className="text-primary flex h-[1lh] items-center">
                <span className="text-xs">❤️</span>
              </span>
              <span className="text-slate-700">{feature.text}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.3, delay: 0.3 } }}
        className="mt-auto w-full"
      >
        <Link
          href="/sign-up"
          className={`block w-full cursor-pointer rounded-full px-4 py-3 text-center font-bold ${
            isPremium
              ? 'bg-primary hover:bg-primary-dark text-white shadow-sm'
              : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
        >
          {buttonText}
        </Link>
      </motion.div>
    </motion.div>
  );
}
