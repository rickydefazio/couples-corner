export type Testimonial = {
  quote: string;
  author: string;
  isPremiumMember: boolean;
  rating: number; // Out of 5
  yearsTogether: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'These experiences have been a game-changer for us. We have tried so many new things and have had so much fun together.',
    author: 'Riccardo & Asmara',
    isPremiumMember: true,
    rating: 5,
    yearsTogether: 3,
  },
  {
    quote:
      'We love the monthly moments! They keep us connected and bring a lot of laughs.',
    author: 'Paul & Isabelle',
    isPremiumMember: true,
    rating: 4.5,
    yearsTogether: 10,
  },
  {
    quote:
      'The monthly moment is fire. We even got our friend group to do some of them with us! Double date night!',
    author: 'Renee & Chris',
    isPremiumMember: true,
    rating: 5,
    yearsTogether: 5,
  },
  {
    quote:
      'We tried things we never would have thought of on our own. It has been a lot of fun and has brought us closer together.',
    author: 'Jen & Martin',
    isPremiumMember: true,
    rating: 4,
    yearsTogether: 12,
  },
  {
    quote:
      'Finally broke our dinner-and-movie routine! The variety of activities has brought so much excitement back into our relationship.',
    author: 'Andrew & Sarah',
    isPremiumMember: true,
    rating: 5,
    yearsTogether: 12,
  },
  {
    quote:
      'Saved us from endless "what should we do" conversations. Now we actually look forward to planning our time together!',
    author: 'Brad & Meredith',
    isPremiumMember: true,
    rating: 5,
    yearsTogether: 12,
  },
];
