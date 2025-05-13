import type { LucideIcon, LucideProps } from 'lucide-react';
import {
  BarChart,
  Calendar,
  Car,
  Check,
  CircleDollarSign,
  Clock,
  Gift,
  Heart,
  HeartPulse,
  House,
  ListCheck,
  MapPin,
  Plane,
} from 'lucide-react';

// Create a lookup object with only the icons you use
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
  // Add more as needed
};

interface IconProps extends LucideProps {
  name: string;
}

export const Icon = ({ name, size = 16, className, ...props }: IconProps) => {
  // Use the requested icon or fall back to a default
  const IconComponent = iconComponents[name] || Heart;
  return <IconComponent size={size} className={className} {...props} />;
};

export default Icon;
