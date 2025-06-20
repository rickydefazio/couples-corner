import type { LucideIcon, LucideProps } from 'lucide-react';
import {
  ArrowUpDown,
  Baby,
  BarChart,
  Bell,
  Book,
  BookOpen,
  BookPlus,
  Calendar,
  CalendarDays,
  Car,
  Check,
  CircleDollarSign,
  Clock,
  Film,
  Gamepad2,
  Gem,
  Gift,
  GlassWater,
  Hammer,
  Heart,
  HeartPulse,
  HelpingHand,
  Home,
  House,
  Leaf,
  ListCheck,
  MapPin,
  MapPlus,
  Moon,
  Mountain,
  MountainSnow,
  NotebookPen,
  Plane,
  Sun,
  Swords,
  Trophy,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

const iconComponents: Record<string, LucideIcon> = {
  MapPin,
  Clock,
  Car,
  Heart,
  CircleDollarSign,
  BarChart,
  HeartPulse,
  Plane,
  Gift,
  House,
  Check,
  Calendar,
  ListCheck,
  Bell,
  NotebookPen,
  Swords,
  Users,
  CalendarDays,
  Gem,
  Baby,
  MountainSnow,
  MapPlus,
  BookPlus,
  Sun,
  Mountain,
  Home,
  Moon,
  UtensilsCrossed,
  Leaf,
  HelpingHand,
  Film,
  BookOpen,
  Hammer,
  Gamepad2,
  Book,
  Trophy,
  GlassWater,
  ArrowUpDown,
};

interface IconProps extends LucideProps {
  name: string;
}

export const DynamicIcon = ({
  name,
  size = 16,
  className,
  ...props
}: IconProps) => {
  const IconComponent = iconComponents[name] || Heart;
  return <IconComponent size={size} className={className} {...props} />;
};

export default DynamicIcon;
