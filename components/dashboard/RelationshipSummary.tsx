'use client';

import { Card } from '@/components/ui/card';
import { useCoupleContext } from '@/contexts/CoupleContext';
import { useTimeTracking } from '@/hooks/useTimeTracking';
import { parseLocalDate } from '@/utils';
import { format } from 'date-fns';
import { CalendarHeart, Camera, Heart } from 'lucide-react';

const units = ['years', 'months', 'days', 'hours', 'minutes'] as const;

export default function RelationshipSummary() {
  const {
    coupleName,
    relationshipStartDate,
    totalMomentsCompleted,
    daysUntilAnniversary,
  } = useCoupleContext();
  const { dateTimeData } = useTimeTracking(relationshipStartDate);
  const start = parseLocalDate(relationshipStartDate);
  // The server and the couple may be on different calendar days.
  const daysLeft = dateTimeData && daysUntilAnniversary;

  return (
    <section className="space-y-6 text-center sm:space-y-8">
      <header>
        <h1 className="font-primary text-primary text-4xl leading-snug text-balance wrap-anywhere sm:text-5xl lg:text-6xl">
          {coupleName}
        </h1>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Together since{' '}
          <time dateTime={relationshipStartDate}>
            {format(start, 'MMMM d, yyyy')}
          </time>
        </p>
      </header>

      <Card className="grid grid-cols-2 gap-x-0 gap-y-5 border-slate-200 p-5 sm:p-6 lg:grid-cols-[2fr_1fr_1fr] lg:py-7">
        <div className="col-span-2 border-b border-slate-200 pb-5 lg:col-span-1 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
          <h2 className="flex items-center justify-center gap-2 text-sm font-bold text-slate-700">
            <Heart
              aria-hidden="true"
              className="text-primary size-5 fill-current"
            />
            Time Together
          </h2>
          <dl className="mt-3 grid grid-cols-5">
            {units.map((unit) => {
              const value = dateTimeData?.[unit];
              return (
                <div key={unit} className="flex flex-col-reverse gap-1">
                  <dt className="text-xs text-slate-600 sm:text-sm">
                    {value === 1 ? unit.slice(0, -1) : unit}
                  </dt>
                  <dd className="text-2xl font-bold text-slate-800 tabular-nums sm:text-3xl">
                    {value ?? '–'}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
        <div className="flex flex-col items-center gap-1 border-r border-slate-200">
          <h2 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 sm:text-sm">
            <CalendarHeart aria-hidden="true" className="text-primary size-5" />
            Anniversary
          </h2>
          <p className="text-2xl font-bold text-slate-800 sm:text-3xl">
            {daysLeft === 0 ? 'Today!' : (daysLeft ?? '–')}
          </p>
          <p className="text-xs text-balance text-slate-600 sm:text-sm">
            {daysLeft === 0
              ? 'Happy anniversary!'
              : daysLeft === 1
                ? 'day to go'
                : 'days to go'}
          </p>
        </div>
        <div className="flex flex-col items-center gap-1">
          <h2 className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 sm:text-sm">
            <Camera aria-hidden="true" className="text-primary size-5" />
            Memories
          </h2>
          <p className="text-2xl font-bold text-slate-800 sm:text-3xl">
            {totalMomentsCompleted.toLocaleString('en-US')}
          </p>
          <p className="text-xs text-balance text-slate-600 sm:text-sm">
            {totalMomentsCompleted === 1
              ? 'moment captured'
              : 'moments captured'}
          </p>
        </div>
      </Card>
    </section>
  );
}
