'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useCallback, useState } from 'react';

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
        'The couple challenges have brought so much joy to our relationship.',
      author: 'Paul & Isabelle',
      isPremiumMember: true,
      rating: 4,
      yearsTogether: 2,
    },
    {
      quote:
        'We love the monthly challenges! They keep us connected and bring a lot of laughs.',
      author: 'Renee & Chris',
      isPremiumMember: true,
      rating: 5,
      yearsTogether: 5,
    },
  ];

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
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-yellow-400">
            {i < rating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  return (
    <section className="relative mt-16">
      <div
        className="overflow-hidden"
        ref={emblaRef}
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
      >
        <div className="flex">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex min-h-[240px] min-w-full flex-col justify-center rounded-full bg-gray-100 p-6 text-center text-gray-700 opacity-80 transition-opacity duration-500"
            >
              {renderStars(testimonial.rating)}
              <p className="mt-3 italic">&quot;{testimonial.quote}&quot;</p>
              <div className="text-primary mt-2 font-medium">
                - {testimonial.author}
              </div>
              <div className="mt-3 flex justify-center space-x-3">
                <span className="rounded-full bg-pink-100 px-3 py-1 text-xs text-pink-800">
                  {testimonial.yearsTogether} years together
                </span>
                {testimonial.isPremiumMember && (
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800">
                    Verified Premium Member
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
