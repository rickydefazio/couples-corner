import { format, parseISO } from 'date-fns';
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

export const formatDate = (dateString: string): string => {
  const date = parseISO(dateString);
  return format(date, 'MMMM d, yyyy');
};

// TODO: Add many more icons
export const getCategoryIcon = (category: string) => {
  const iconSize = 20;
  const iconClass = 'text-foreground';

  switch (category) {
    case 'romantic':
      return <HeartPulse size={iconSize} className={iconClass} />;
    case 'travel':
      return <Plane size={iconSize} className={iconClass} />;
    case 'family':
      return <Home size={iconSize} className={iconClass} />;
    case 'financial':
      return <CircleDollarSign size={iconSize} className={iconClass} />;
    case 'parenting':
      return <Baby size={iconSize} className={iconClass} />;
    case 'milestone':
      return <Gem size={iconSize} className={iconClass} />;
    case 'dinner':
      return <Utensils size={iconSize} className={iconClass} />;
    case 'movie':
      return <Film size={iconSize} className={iconClass} />;
    case 'music':
      return <Music size={iconSize} className={iconClass} />;
    case 'art':
      return <PaintRoller size={iconSize} className={iconClass} />;
    case 'other':
    default:
      return <Heart size={iconSize} className={iconClass} />;
  }
};
