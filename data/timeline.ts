export interface TimelineEventType {
  id: string;
  date: string; // ISO date string
  title: string;
  category: string;
  description: string;
}

export const timelineEvents: TimelineEventType[] = [
  {
    id: '1',
    date: '2022-07-30',
    title: 'First Date',
    category: 'romantic',
    description:
      'We met at Barnes and Noble. Exploring the store together until we found a cozy corner to sit and talk. We decided to go to a local ice rink. We skated and laughed, and we knew we had to see each other again.',
  },
  {
    id: '2',
    date: '2022-09-08',
    title: 'First Vacation',
    category: 'travel',
    description: 'Our trip to the waterpark. We had a great time together.',
  },
  {
    id: '3',
    date: '2023-09-01',
    title: 'Moved In Together',
    category: 'family',
    description:
      'Combining our lives into one home. So many boxes, but worth every minute.',
  },
  {
    id: '4',
    date: '2024-01-01',
    title: 'Engaged',
    category: 'commitment',
    description: 'We got engaged on a beautiful day at the beach.',
  },
  {
    id: '5',
    date: '2024-05-01',
    title: 'Married',
    category: 'family',
    description: 'We got married on a beautiful day at the beach.',
  },
  {
    id: '6',
    date: '2025-05-01',
    title: 'First Child',
    category: 'parenting',
    description: 'Our beautiful daughter was born.',
  },
];
