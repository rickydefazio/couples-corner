'use client';

import {
  Award,
  Car,
  Clock,
  Heart,
  MapPin,
  MapPlus,
  ShoppingBag,
} from 'lucide-react';
import { motion } from 'motion/react';

import ChallengeCard from '@/components/challenges/ChallengeCard';

interface Tag {
  icon: React.ReactNode;
  label: string;
}

export interface Challenge {
  id: number;
  title: string;
  description: string;
  tags: Tag[];
  spice?: '🌶️' | '🌶️🌶️' | '🌶️🌶️🌶️';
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

export default function ChallengeCollection() {
  const challenges: Challenge[] = [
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
      spice: '🌶️',
      image: '/picnic.png?height=400&width=300',
      completed: true,
      locked: false,
      isPremium: false,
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
      spice: '🌶️',
      image: '/board-game.png?height=400&width=300',
      completed: false,
      locked: true,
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
      spice: '🌶️',
      image: '/road-trip.png?height=400&width=300',
      completed: false,
      locked: true,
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
    //   spice: '🌶️🌶️🌶️',
    //   image: '/date-placeholder.png?height=400&width=300',
    //   completed: true,
    //   locked: false,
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

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className="my-16 grid grid-cols-1 justify-items-center gap-6 px-2 py-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </motion.section>
  );
}
