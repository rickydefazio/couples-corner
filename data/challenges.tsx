import {
  Award,
  Car,
  Clock,
  Heart,
  MapPin,
  MapPlus,
  ShoppingBag,
} from 'lucide-react';

interface Tag {
  icon: React.ReactNode;
  label: string;
}

// TODO: Restructure challenges to mirror what I want from the DB
export interface Challenge {
  id: number;
  title: string;
  description: string;
  tags: Tag[];
  spicy: boolean;
  image: string;
  completed?: boolean;
  locked?: boolean;
  isPremium?: boolean;
  badge?: {
    name: string;
    image: React.ReactNode;
  };
  expectations: string[];
}

export const challenges: Challenge[] = [
  {
    id: 1,
    title: 'Sunset Adventure',
    description:
      "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
    tags: [
      { icon: <MapPin size={16} />, label: 'Outdoor' },
      { icon: <Clock size={16} />, label: '3-4 Hours' },
      { icon: <Car size={16} />, label: 'Transportation' },
      { icon: <Heart size={16} />, label: 'Medium Cost' },
    ],
    image: '/picnic.png?height=400&width=300',
    completed: true,
    locked: false,
    spicy: true,
    isPremium: true,
    badge: {
      name: 'Adventurers',
      image: <MapPlus size={24} />,
    },
    expectations: [
      'Intimate moments together',
      'Emotional connection',
      'Surprising revelations',
    ],
  },
  {
    id: 2,
    title: 'Strategic Hearts',
    description:
      'Dim the lights, set out your favorite snacks, and prepare for a night of playful competition. Every move brings you closer, as strategy meets laughter in this intimate board game showdown...',
    tags: [
      { icon: <MapPin size={16} />, label: 'Indoor' },
      { icon: <Clock size={16} />, label: '2-3 Hours' },
      { icon: <Heart size={16} />, label: 'Low Cost' },
      { icon: <ShoppingBag size={16} />, label: 'Supplies Needed' },
    ],
    image: '/board-game.png?height=400&width=300',
    completed: false,
    locked: true,
    spicy: false,
    isPremium: true,
    badge: {
      name: 'Game Masters',
      image: <Award size={20} fill="currentColor" />,
    },
    expectations: [
      'Intimate moments together',
      'Emotional connection',
      'Surprising revelations',
    ],
  },
  {
    id: 3,
    title: 'Road Trip',
    description:
      'Pack your bags and hit the road for an unforgettable adventure. From scenic views to unexpected discoveries, this road trip promises a journey of fun and surprises...',
    tags: [
      { icon: <MapPin size={16} />, label: 'Outdoor' },
      { icon: <Clock size={16} />, label: '3-4 Hours' },
      { icon: <Car size={16} />, label: 'Transportation' },
      { icon: <Heart size={16} />, label: 'Medium Cost' },
    ],
    image: '/road-trip.png?height=400&width=300',
    completed: false,
    locked: true,
    spicy: false,
    isPremium: true,
    badge: {
      name: 'Road Warriors',
      image: <Award size={20} fill="currentColor" />,
    },
    expectations: [
      'Intimate moments together',
      'Emotional connection',
      'Surprising revelations',
    ],
  },
  // {
  //   id: 4,
  //   title: 'Midnight Whispers',
  //   description:
  //     'The darkness hides your secrets as you take turns sharing desires that have never left your lips before. What will you discover about each other when inhibitions fade away?',
  //   tags: [
  //     { icon: <MapPin size={16} />, label: 'Indoor' },
  //     { icon: <Clock size={16} />, label: '2-3 Hours' },
  //     { icon: <Heart size={16} />, label: 'Low Cost' },
  //   ],
  //   image: '/date-placeholder.png?height=400&width=300',
  //   completed: true,
  //   locked: false,
  //   spicy: true,
  //   isPremium: true,
  //   badge: {
  //     name: 'Road Warriors',
  //     image: <AwardIcon size={20} fill="currentColor" />,
  //   },
  //   expectations: [
  //     'Intimate moments together',
  //     'Emotional connection',
  //     'Surprising revelations',
  //   ],
  // },
];

// const sampleChallenge = {
//   id: '1',
//   title: 'Romantic Sunset Picnic',
//   backstory:
//     "In the hustle of daily life, it's easy to forget the simple joys of being together. This challenge invites you both to slow down, disconnect from the digital world, and reconnect with each other against the backdrop of a stunning sunset. Find a special spot, share a meal, and create memories that will last long after the sun dips below the horizon.",
//   duration: '3-4 hours',
//   supplies: [
//     { name: 'Picnic blanket', type: 'other' },
//     { name: 'Favorite foods and drinks', type: 'other' },
//     { name: 'Music player', type: 'music' },
//     { name: 'Transportation', type: 'car' },
//     { name: 'Camera/phone', type: 'other' },
//     { name: 'Candles (optional)', type: 'other' },
//   ],
//   instructions: [
//     'Research and choose a scenic location with a good view of the sunset.',
//     'Pack a special picnic with both of your favorite foods and drinks.',
//     'Prepare a playlist of songs that are meaningful to your relationship.',
//     'Arrive at your spot at least 30 minutes before sunset.',
//     'Set up your picnic space and create a cozy atmosphere.',
//     'During the picnic, take turns sharing three things you appreciate about each other.',
//     'Watch the sunset together, being fully present in the moment.',
//     'Take a selfie or photo together with the sunset in the background as a memory.',
//   ],
// };
