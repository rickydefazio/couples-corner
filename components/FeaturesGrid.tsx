import {
  Award,
  CalendarDays,
  Clock,
  Heart,
  MessageSquare,
  Users,
} from 'lucide-react';

export default function FeaturesGrid() {
  const features = [
    {
      icon: <CalendarDays className="text-primary h-6 w-6" />,
      title: 'Interactive Timeline',
      description:
        'Document your relationship journey with photos, notes, and special moments in a beautiful interactive timeline.',
    },
    {
      icon: <MessageSquare className="text-primary h-6 w-6" />,
      title: 'Couple Challenges',
      description:
        'Strengthen your bond with fun, thoughtful challenges designed to bring you closer together.',
    },
    {
      icon: <Heart className="text-primary h-6 w-6" />,
      title: 'Milestone Tracking',
      description:
        'Never miss an important date with automatic reminders for anniversaries and special occasions.',
    },
    {
      icon: <Clock className="text-primary h-6 w-6" />,
      title: 'Memory Preservation',
      description:
        'Create a digital memory bank of your relationship that you can look back on for years to come.',
    },
    {
      icon: <Award className="text-primary h-6 w-6" />,
      title: 'Relationship Insights',
      description:
        'Gain meaningful insights into your relationship patterns and growth over time.',
    },
    {
      icon: <Users className="text-primary h-6 w-6" />,
      title: 'Private Sharing',
      description:
        'Share special moments with family and friends while keeping your intimate details private.',
    },
  ];

  return (
    <section className="relative overflow-hidden py-12">
      <h2 className="font-primary text-primary mb-8 text-center text-3xl md:text-4xl">
        Keep Your Love Story Alive
      </h2>

      <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
        Our thoughtfully designed features help you document, celebrate, and
        strengthen your relationship.
      </p>

      <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* background glow */}
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[90%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-red-100/90 via-red-100/60 to-red-100/30 opacity-60 blur-[80px]"></div>

        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center rounded-xl border border-pink-100 bg-white/90 p-8 shadow-md backdrop-blur-sm"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              {feature.icon}
            </div>
            <h3 className="mb-3 text-center text-xl font-bold">
              {feature.title}
            </h3>
            <p className="text-center text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
