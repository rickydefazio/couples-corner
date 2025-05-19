'use client';

import { useRelationshipContext } from '@/contexts/RelationshipContext';
import {
  addDays,
  addMonths,
  differenceInDays,
  differenceInMonths,
  differenceInWeeks,
  format,
  isBefore,
} from 'date-fns';
import { Bell, CalendarDays, Gift, Heart, Sword } from 'lucide-react';
import { motion } from 'motion/react';

type Reminder = {
  id: string;
  title: string;
  date: Date;
  type: 'anniversary' | 'birthday' | 'challenge' | 'milestone';
  icon: React.ReactNode;
};

export default function UpcomingReminders({
  className = '',
}: {
  className?: string;
}) {
  const { startDate } = useRelationshipContext();

  // TODO: Pull data from the database
  const now = new Date();

  const reminders = [
    {
      id: '1',
      title: 'Monthly Anniversary',
      date: addMonths(now, 1),
      type: 'anniversary',
      icon: <Heart className="text-rose-500" size={18} />,
    },
    {
      id: '2',
      title: 'Challenge Expires',
      date: addDays(now, 3),
      type: 'challenge',
      icon: <Sword className="text-blue-500" size={18} />,
    },
    {
      id: '3',
      title: "Partner's Birthday",
      date: addMonths(now, 2),
      type: 'birthday',
      icon: <Gift className="text-purple-500" size={18} />,
    },
    {
      id: '4',
      title: 'Anniversary',
      date: addMonths(now, 3),
      type: 'anniversary',
      icon: <CalendarDays className="text-blue-500" size={18} />,
    },
  ]
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .filter((reminder) => !isBefore(reminder.date, now));

  const getTimeLabel = (date: Date) => {
    const days = differenceInDays(date, now);
    const weeks = differenceInWeeks(date, now);
    const months = differenceInMonths(date, now);

    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    if (days < 30) return `${days} days`;
    if (days < 90) return `${weeks} weeks`;
    if (days < 365) return `${months} months`;
    return format(date, 'MMM d');
  };

  return (
    <div
      className={`relative flex h-[372px] flex-col overflow-hidden rounded-xl bg-white shadow-md ${className}`}
    >
      <div className="flex items-center justify-between border-b border-slate-200 p-5">
        <h2 className="text-lg font-semibold">Upcoming Reminders</h2>
        <Bell size={20} className="text-slate-600 dark:text-slate-400" />
      </div>

      {reminders.length > 0 ? (
        <div className="max-h-full divide-y divide-slate-100 overflow-y-auto">
          {reminders.map((reminder, index) => (
            <motion.div
              key={reminder.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center justify-between p-4 transition-colors hover:bg-slate-50"
            >
              <div className="flex items-center">
                <div className="mr-3 rounded-full bg-slate-100 p-2">
                  {reminder.icon}
                </div>
                <div>
                  <h3 className="font-medium">{reminder.title}</h3>
                  <p className="text-xs text-slate-500">
                    {format(reminder.date, 'EEEE, MMMM d')}
                  </p>
                </div>
              </div>
              <div
                className={`text-center text-sm font-medium ${
                  isBefore(reminder.date, addDays(now, 7))
                    ? 'text-rose-700'
                    : 'text-slate-700'
                }`}
              >
                {getTimeLabel(reminder.date)}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="p-6 text-center text-slate-500">
          <p>No upcoming reminders</p>
        </div>
      )}

      {/* <div className="sticky bottom-0 mt-auto border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/80">
        <button className="text-primary hover:text-primary-dark flex w-full items-center justify-center text-sm font-medium">
          <span>Add Reminder</span>
        </button>
      </div> */}
    </div>
  );
}
