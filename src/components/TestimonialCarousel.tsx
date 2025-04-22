import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useCallback, useState } from 'react';

type Testimonial = {
  quote: string;
  author: string;
};

export default function TestimonialCarousel() {
  const testimonials: Testimonial[] = [
    {
      quote: 'Premium tier has been a relationship game-changer for us!',
      author: 'Riccardo & Asmara',
    },
    {
      quote:
        'The couple challenges have brought so much joy to our relationship.',
      author: 'Paul & Isabelle',
    },
    {
      quote:
        'We love the monthly challenges! They keep us connected and bring a lot of laughs.',
      author: 'Renee & Chris',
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
              className="flex min-h-[160px] min-w-full flex-col justify-center rounded-full bg-gray-50 p-6 text-center text-gray-700 italic opacity-80 transition-opacity duration-500"
            >
              <p className="text-lg">&quot;{testimonial.quote}&quot;</p>
              <div className="text-primary mt-2 font-medium">
                - {testimonial.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
