import { DynamicIcon } from '@/components/DynamicIcon';
import { Card, CardContent } from '@/components/ui/card';

interface StatBoxProps {
  icon: string;
  title: string;
  value: string | number;
  className?: string;
}

interface StatsGridProps {
  stats?: StatBoxProps[];
  className?: string;
}

/**
 * Individual stat box component with centered content
 */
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

/**
 * Responsive grid component that displays 3 stat boxes
 * Mobile-first approach: stacked on mobile, 3 columns on larger screens
 */
export function StatsGrid({ stats, className }: StatsGridProps) {
  // Default placeholder data
  const defaultStats: StatBoxProps[] = [
    {
      icon: 'Heart',
      title: 'Total Memories',
      value: '42',
    },
    {
      icon: 'Users',
      title: 'Shared Moments',
      value: '28',
    },
    {
      icon: 'CalendarDays',
      title: 'Days Together',
      value: '365',
    },
  ];

  const statsToDisplay = stats || defaultStats;

  return (
    <div
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className || ''}`}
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
