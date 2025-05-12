import {
  Car,
  CircleDollarSign,
  Clock,
  Gift,
  Heart,
  MapPin,
} from 'lucide-react';

const IconSelector: React.FC<{ iconName: string; className?: string }> = ({
  iconName,
  className,
}) => {
  switch (iconName) {
    case 'MapPin':
      return <MapPin size={16} />;
    case 'Clock':
      return <Clock size={16} />;
    case 'Car':
      return <Car size={16} />;
    case 'Heart':
      return <Heart size={16} />;
    case 'CircleDollarSign':
      return <CircleDollarSign size={16} />;
    default:
      return <Gift size={16} />;
  }
};

export default IconSelector;
