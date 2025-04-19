import ChallengeCard, { Challenge } from './ChallengeCard';
import {
  HeartIcon,
  ClockIcon,
  MapPinIcon,
  UtensilsIcon,
  ShoppingBagIcon,
  CarIcon,
} from '@/components/Icons';

export default function ChallengeCollection() {
  const challenges: Challenge[] = [
    {
      id: 1,
      title: 'Midnight Whispers',
      description:
        'The darkness hides your secrets as you take turns sharing desires that have never left your lips before. What will you discover about each other when inhibitions fade away?',
      tags: [
        { icon: <MapPinIcon />, label: 'Indoor' },
        { icon: <ClockIcon />, label: '2-3 Hours' },
        { icon: <HeartIcon />, label: 'Low Cost' },
      ],
      spice: '🌶️',
      image: '/date-placeholder.png?height=400&width=300',
      completed: true,
      locked: false,
    },
    {
      id: 2,
      title: 'Taste of Desire',
      description:
        "One sense heightened, others teased. When you can't see what's coming next, every touch, taste, and whisper becomes an adventure that leaves you wanting more...",
      tags: [
        { icon: <MapPinIcon />, label: 'Indoor' },
        { icon: <ClockIcon />, label: '1-2 Hours' },
        { icon: <UtensilsIcon />, label: 'Food' },
        { icon: <ShoppingBagIcon />, label: 'Supplies Needed' },
      ],
      spice: '🌶️🌶️',
      image: '/date-placeholder.png?height=400&width=300',
      isPremium: true,
      locked: true,
    },
    {
      id: 3,
      title: 'Sunset Adventure',
      description:
        "The day's final light guides you to a secret destination. Pack a blanket and follow the map to where the horizon meets your wildest dreams...",
      tags: [
        { icon: <MapPinIcon />, label: 'Outdoor' },
        { icon: <ClockIcon />, label: '3-4 Hours' },
        { icon: <CarIcon />, label: 'Transportation' },
        { icon: <HeartIcon />, label: 'Medium Cost' },
      ],
      spice: '🌶️🌶️🌶️',
      image: '/date-placeholder.png?height=400&width=300',
      completed: false,
      locked: true,
      isPremium: true,
    },
  ];

  return (
    <section className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </section>
  );
}
