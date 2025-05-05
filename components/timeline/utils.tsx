import {
  Baby,
  CircleDollarSign,
  Film,
  Gem,
  Heart,
  HeartPulse,
  Home,
  Music,
  PaintRoller,
  Plane,
  Utensils,
} from 'lucide-react';
import { ReactNode } from 'react';

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

// TODO: Add many more icons
export const getCategoryIcon = (category: string): ReactNode => {
  switch (category) {
    case 'romantic':
      return <HeartPulse size={16} className="text-white" />;
    case 'travel':
      return <Plane size={16} className="text-white" />;
    case 'family':
      return <Home size={16} className="text-white" />;
    case 'financial':
      return <CircleDollarSign size={16} className="text-white" />;
    case 'parenting':
      return <Baby size={16} className="text-white" />;
    case 'commitment':
      return <Gem size={16} className="text-white" />;
    case 'dinner':
      return <Utensils size={16} className="text-white" />;
    case 'movie':
      return <Film size={16} className="text-white" />;
    case 'music':
      return <Music size={16} className="text-white" />;
    case 'art':
      return <PaintRoller size={16} className="text-white" />;
    case 'other':
      return <Heart size={16} className="text-white" />;
  }
};
