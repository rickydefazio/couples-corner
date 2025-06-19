import { DynamicIcon } from '@/components/DynamicIcon';
import { Card, CardContent } from '@/components/ui/card';
import { CoupleContextData } from '@/contexts/CoupleContext';

interface StatBoxProps {
  icon: string;
  title: string;
  value: string | number;
  className?: string;
}

interface StatsGridProps {
  coupleContext: CoupleContextData;
  className?: string;
}

function StatBox({ icon, title, value, className }: StatBoxProps) {
  return (
    <Card className={`${className || ''}`}>
      <CardContent className="flex min-h-[140px] flex-col items-center justify-center gap-3 text-center">
        <div className="bg-primary/10 rounded-full p-3">
          <DynamicIcon name={icon} size={24} className="text-primary" />
        </div>
        <div className="space-y-1">
          <h3 className="text-muted-foreground text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function StatsGrid({ coupleContext, className }: StatsGridProps) {
  const { daysUntilAnniversary, totalMomentsCompleted } = coupleContext;

  const statsToDisplay = [
    {
      icon: 'CalendarDays',
      title: 'Days Until Anniversary',
      value: daysUntilAnniversary,
    },

    {
      icon: 'Heart',
      title: 'Shared Moments',
      value: totalMomentsCompleted,
    },
  ];

  return (
    <div
      className={`relative mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 ${className || ''}`}
    >
      {statsToDisplay.map((stat, index) => (
        <StatBox
          key={index}
          icon={stat.icon}
          title={stat.title}
          value={stat.value}
          className="transition-shadow duration-200 hover:shadow-md"
        />
      ))}
    </div>
  );
}

export default StatsGrid;
