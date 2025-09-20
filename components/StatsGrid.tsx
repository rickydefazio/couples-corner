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
    <Card
      className={`group hover:shadow-primary/20 hover:shadow-primary/10 relative overflow-hidden border-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${className || ''}`}
    >
      {/* Animated background gradient overlay */}
      <div className="from-primary/10 absolute inset-0 bg-gradient-to-br via-transparent to-purple-500/10 opacity-0 transition-all duration-500 group-hover:opacity-100" />

      {/* Subtle animated pattern overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

      <CardContent className="relative flex items-center justify-between px-4 py-0">
        <div className="flex items-center gap-3">
          <div className="from-primary/20 to-primary/10 group-hover:from-primary/30 group-hover:to-primary/20 group-hover:shadow-primary/20 rounded-full bg-gradient-to-br p-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
            <DynamicIcon
              name={icon}
              size={20}
              className="text-primary transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <h3 className="text-sm font-medium text-slate-300 transition-colors duration-300 group-hover:text-white">
            {title}
          </h3>
        </div>
        <p className="group-hover:from-primary group-hover:to-primary/80 bg-gradient-to-r from-white to-slate-200 bg-clip-text text-xl font-bold text-transparent transition-all duration-300">
          {value}
        </p>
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
      icon: 'HeartPulse',
      title: 'Captured Moments',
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
          className="animate-in fade-in-0 slide-in-from-bottom-4"
        />
      ))}
    </div>
  );
}

export default StatsGrid;
