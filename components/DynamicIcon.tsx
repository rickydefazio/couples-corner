import type { LucideIcon, LucideProps } from 'lucide-react';
import {
  Baby,
  BarChart,
  Bell,
  BookPlus,
  Calendar,
  CalendarDays,
  Car,
  Check,
  CircleDollarSign,
  Clock,
  Gem,
  Gift,
  Heart,
  HeartPulse,
  House,
  ListCheck,
  MapPin,
  MapPlus,
  MountainSnow,
  NotebookPen,
  Plane,
  Swords,
  Users,
} from 'lucide-react';

// Add Icons here as needed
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
