import { DirectionType } from '@/components/Journal/types';
import { DURATION, DELAY, STAGGER, EASE } from '@/utils/animation';

export const animations = {
  overlay: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: DURATION.DEFAULT, ease: EASE.OUT },
    },
    exit: {
      opacity: 0,
      transition: { duration: DURATION.MEDIUM, ease: EASE.OUT },
    },
  },

  modal: {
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
      transition: { duration: DURATION.MEDIUM, ease: EASE.OUT },
    },
  },

  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: DURATION.DEFAULT,
        ease: EASE.OUT,
        staggerChildren: STAGGER.MEDIUM,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: DURATION.MEDIUM,
        ease: EASE.OUT,
      },
    },
  },

  prompt: {
    hidden: (d: DirectionType) => ({
      opacity: 0,
      x: d === 'next' ? 10 : -10,
    }),
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: DURATION.MEDIUM, ease: EASE.OUT },
    },
    exit: (d: DirectionType) => ({
      opacity: 0,
      x: d === 'next' ? -10 : 10,
      transition: { duration: DURATION.FAST, ease: EASE.OUT },
    }),
  },

  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION.DEFAULT, ease: EASE.OUT },
    },
  },

  title: {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: DURATION.DEFAULT,
        ease: EASE.OUT,
        delay: DELAY.MEDIUM,
      },
    },
  },

  action: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: DURATION.DEFAULT,
        ease: EASE.OUT,
        delay: DELAY.MEDIUM,
      },
    },
  },

  footer: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: DURATION.DEFAULT,
        ease: EASE.OUT,
        delay: DELAY.LARGE,
      },
    },
  },
};
