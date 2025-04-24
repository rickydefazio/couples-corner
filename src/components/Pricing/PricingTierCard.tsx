import { motion } from 'framer-motion';

import {
  variants,
  DURATION,
  DELAY,
  interactions,
  VIEWPORT,
} from '@/utils/animation';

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
      variants={variants.fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT.ONCE_HALF}
      transition={{ duration: DURATION.DEFAULT, delay: index * DELAY.SMALL }}
      whileHover={interactions.cardHover}
      className={`relative flex max-w-[473px] flex-1 flex-col rounded-xl p-6 text-left shadow-md md:p-8 ${
        isPremium
          ? 'border-primary to-primary/10 border-2 bg-gradient-to-br from-white'
          : 'border border-gray-200 hover:border-gray-300'
      } `}
    >
      {isPremium && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: DELAY.SMALL,
            duration: DURATION.DEFAULT,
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
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.TINY }}
        className={`mb-3 text-2xl font-bold ${
          isPremium ? 'text-primary font-secondary' : 'text-gray-800'
        }`}
      >
        {title}
      </motion.h3>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.SMALL }}
        className="mb-3"
      >
        <span
          className={`text-3xl font-bold ${isPremium ? 'text-primary' : 'text-gray-800'}`}
        >
          {price}
        </span>
        {isPremium && (
          <>
            <span className="ml-1 text-sm text-gray-700">/month</span>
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
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.MEDIUM }}
        className="mb-6 font-medium text-gray-700"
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
                duration: DURATION.MEDIUM,
                delay: DELAY.MEDIUM + idx * DELAY.TINY,
              }}
            >
              <span className="text-primary flex h-[1lh] items-center">
                <span className="text-xs">❤️</span>
              </span>
              <span className="text-gray-700">{feature.text}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.button
        whileHover={interactions.buttonHover}
        whileTap={interactions.buttonTap}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.LARGE }}
        className={`mt-auto w-full cursor-pointer rounded-full px-4 py-3 font-bold ${
          isPremium
            ? 'bg-primary hover:bg-primary-dark text-white shadow-sm'
            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
        } `}
      >
        {buttonText}
      </motion.button>
    </motion.div>
  );
}
