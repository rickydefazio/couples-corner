'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { Star, StarHalf } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';

type Testimonial = {
  quote: string;
  author: string;
  isPremiumMember: boolean;
  rating: number; // Out of 5
  yearsTogether: number;
};

export default function TestimonialCarousel() {
  const testimonials: Testimonial[] = [
    {
      quote: 'Premium tier has been a relationship game-changer for us!',
      author: 'Riccardo & Asmara',
      isPremiumMember: true,
      rating: 5,
      yearsTogether: 3,
    },
    {
      quote:
        'We love the monthly challenges! They keep us connected and bring a lot of laughs.',
      author: 'Paul & Isabelle',
      isPremiumMember: true,
      rating: 4.5,
      yearsTogether: 10,
    },
    {
      quote:
        'The couple challenges have brought so much joy to our relationship.',
      author: 'Renee & Chris',
      isPremiumMember: true,
      rating: 5,
      yearsTogether: 5,
    },
  ];

  const displayedTestimonials = testimonials.filter(
    (testimonial) => testimonial.rating >= 4
  );

  const AUTOPLAY_INTERVAL = 6000;
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const setupAutoPlay = useCallback(() => {
    if (!emblaApi || !autoPlayEnabled) return;

    const autoPlayTimer = setInterval(scrollNext, AUTOPLAY_INTERVAL);

    return () => {
      clearInterval(autoPlayTimer);
    };
  }, [emblaApi, autoPlayEnabled, scrollNext]);

  useEffect(setupAutoPlay, [setupAutoPlay]);

  const pauseAutoPlay = () => setAutoPlayEnabled(false);
  const resumeAutoPlay = () => setAutoPlayEnabled(true);

  const renderStars = (rating: number) => {
    return (
      <div className="flex justify-center">
        {[...Array(5)].map((_, i) => {
          const starValue = i + 1;

          return (
            <span key={i} className="text-yellow-400">
              {starValue <= rating ? (
                <Star size={16} fill="currentColor" />
              ) : starValue - 0.5 <= rating ? (
                <StarHalf size={16} fill="currentColor" />
              ) : null}
            </span>
          );
        })}
      </div>
    );
  };

  // Optimization: Precompute the testimonial animations for better performance
  const testimonialVariants = {
    hidden: { scale: 0.96, opacity: 0.7 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.section
      className="relative mt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
    >
      <div
        className="overflow-hidden"
        ref={emblaRef}
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
      >
        <div className="flex">
          {displayedTestimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="flex min-h-[240px] min-w-full cursor-grab flex-col justify-center rounded-full bg-gray-100 p-6 text-center text-gray-700 opacity-80 transition-opacity duration-500 active:cursor-grabbing"
              variants={testimonialVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  delay: 0.2,
                  duration: 0.3,
                  willChange: 'auto',
                }}
              >
                {renderStars(testimonial.rating)}
              </motion.div>
              <motion.p
                className="mt-3 italic"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  delay: 0.3,
                  duration: 0.4,
                }}
              >
                &quot;{testimonial.quote}&quot;
              </motion.p>
              <motion.div
                className="text-primary mt-2 font-medium"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  delay: 0.3 + 0.1,
                  duration: 0.4,
                }}
              >
                - {testimonial.author}
              </motion.div>
              <motion.div
                className="mt-3 flex justify-center space-x-3"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  delay: 0.3 + 0.2,
                  duration: 0.4,
                }}
              >
                <motion.span
                  className="rounded-full bg-pink-100 px-3 py-1 text-xs text-pink-800"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  {testimonial.yearsTogether} years together
                </motion.span>
                {testimonial.isPremiumMember && (
                  <motion.span
                    className="rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    Verified Premium Member
                  </motion.span>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
