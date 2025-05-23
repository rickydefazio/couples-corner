export type Testimonial = {
  quote: string;
  author: string;
  isPremiumMember: boolean;
  rating: number; // Out of 5
  yearsTogether: number;
};

export const testimonials: Testimonial[] = [
  {
    quote: 'Premium tier has been a relationship game-changer for us!',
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
      'The connection moments have brought so much joy to our relationship.',
    author: 'Renee & Chris',
    isPremiumMember: true,
    rating: 5,
    yearsTogether: 5,
  },
  {
    quote:
      'We value the event-driven timeline and celebration suggestions. It lets us look back on our relationship and see how far we have come.',
    author: 'Jen & Martin',
    isPremiumMember: true,
    rating: 4,
    yearsTogether: 12,
  },
  {
    quote:
      'We value the event-driven timeline and celebration suggestions. It lets us look back on our relationship and see how far we have come.',
    author: 'Andrew & Sarah',
    isPremiumMember: true,
    rating: 4,
    yearsTogether: 12,
  },
  {
    quote:
      'We value the event-driven timeline and celebration suggestions. It lets us look back on our relationship and see how far we have come.',
    author: 'Brad & Meredith',
    isPremiumMember: true,
    rating: 4,
    yearsTogether: 12,
  },
];
