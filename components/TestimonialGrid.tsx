'use client';

import { testimonials } from '@/data/testimonials';
import { Star, StarHalf } from 'lucide-react';
import { motion } from 'motion/react';

export default function TestimonialGrid() {
  const displayedTestimonials = testimonials.filter(
    (testimonial) => testimonial.rating >= 4
  );

  const renderStars = (rating: number) => {
    return (
      <div className="flex justify-center">
        {[...Array(5)].map((_, i) => {
          const starValue = i + 1;

          return (
            <span key={i} className="text-primary">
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

  return (
    <motion.section
      className="relative mt-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5 }}
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayedTestimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            className="focus-within:ring-primary flex min-h-[240px] flex-col justify-center rounded-2xl border border-slate-200 bg-slate-100 p-6 text-center text-slate-700 opacity-80 shadow-lg transition-all duration-500 focus-within:ring-2 focus-within:outline-none hover:-translate-y-1 hover:shadow-2xl"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              delay: 0.2,
              duration: 0.3,
              willChange: 'auto',
            }}
            tabIndex={0}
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
              className="mt-3 flex flex-wrap justify-center gap-3"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                delay: 0.3 + 0.2,
                duration: 0.4,
              }}
            >
              <motion.span
                className="rounded-full border border-pink-200 bg-gradient-to-r from-pink-100 to-purple-100 px-3 py-1 text-xs text-pink-800 shadow-sm"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {testimonial.yearsTogether} years together
              </motion.span>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
