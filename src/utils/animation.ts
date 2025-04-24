/****************************************************
 * Standard animation config for consistent timing
 ****************************************************/

export const DURATION = {
  FAST: 0.2,
  MEDIUM: 0.3,
  DEFAULT: 0.4,
  SLOW: 0.5,
  VERY_SLOW: 0.8,
};

export const DELAY = {
  NONE: 0,
  TINY: 0.05,
  SMALL: 0.1,
  MEDIUM: 0.2,
  LARGE: 0.3,
  EXTRA_LARGE: 0.5,
};

export const STAGGER = {
  FAST: 0.03,
  MEDIUM: 0.05,
  SLOW: 0.08,
};

export const EASE = {
  DEFAULT: [0.2, 0.65, 0.3, 0.9],
  OUT: 'easeOut',
  IN_OUT: 'easeInOut',
};

// Animation variants with performant configuration
export const variants = {
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  },
  fadeInUp: {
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
  },
  fadeInDown: {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 10,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  },
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
        staggerChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  },
  overlay: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.3, ease: 'easeOut' },
    },
  },
};

export const VIEWPORT = {
  ONCE: { once: true },
  ONCE_HALF: { once: true, amount: 0.5 },
  ONCE_FULL: { once: true, amount: 1 },
};

export const interactions = {
  buttonTap: { scale: 0.97 },
  buttonHover: { scale: 1.03 },
  iconHover: { scale: 1.1, rotate: 5 },
  cardHover: { y: -5 },
  springHover: {
    scale: 1.02,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 10,
    },
  },
};
