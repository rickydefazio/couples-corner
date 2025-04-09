'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useCallback, useState } from 'react';

type Testimonial = {
  quote: string;
  author: string;
};

export default function PricingTestimonials() {
  const testimonials: Testimonial[] = [
    {
      quote: 'Premium tier has been a relationship game-changer for us!',
      author: 'Riccardo & Asmara'
    },
    {
      quote:
        'The couple challenges have brought so much joy to our relationship.',
      author: 'Paul & Isabelle'
    }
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

  return (
    <div className='mt-10 relative'>
      <div
        className='overflow-hidden'
        ref={emblaRef}
        onMouseEnter={pauseAutoPlay}
        onMouseLeave={resumeAutoPlay}
      >
        <div className='flex'>
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className='opacity-80 min-w-full p-6 bg-gray-50 rounded-full italic text-gray-600 text-center min-h-[160px] flex flex-col justify-center transition-opacity duration-500'
            >
              <p className='text-lg'>&quot;{testimonial.quote}&quot;</p>
              <div className='mt-2 text-red-500 font-medium'>
                - {testimonial.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
