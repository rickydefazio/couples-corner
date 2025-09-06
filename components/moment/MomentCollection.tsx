'use client';

import DynamicIcon from '@/components/DynamicIcon';
import PageContainer from '@/components/layout/PageContainer';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useMemo, useState } from 'react';

// import { createCheckoutSession } from '@/app/_actions/createCheckoutSession';
import { type MomentType } from '@/lib/data/types';
import { getTagColors } from '@/utils';
import { generateTags } from '@/utils/generateTags';
import {
  Clock,
  DollarSign,
  MapPin,
  Search,
  SlidersHorizontal,
  Sun,
  X
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// type CheckoutFormState = {
//   success: boolean;
//   message: string;
// };

// const INITIAL_STATE: CheckoutFormState = {
//   success: false,
//   message: '',
// };

export default function MomentCollection({
  collection,
  data,
}: {
  collection: string;
  data: readonly MomentType[];
}) {
  // const [state, formAction, isPending] = useActionState(
  //   async (prevState: CheckoutFormState, formData: FormData) => {
  //     try {
  //       await createCheckoutSession(formData);
  //       return { success: true, message: '' };
  //     } catch (error) {
  //       return {
  //         success: false,
  //         message:
  //           error instanceof Error
  //             ? error.message
  //             : 'Something went wrong. Please try again.',
  //       };
  //     }
  //   },
  //   INITIAL_STATE
  // );

  // const pathname = usePathname();
  // const { hasCoreCollection } = useCoupleContext();

  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [durationFilter, setDurationFilter] = useState<string>('all');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [timeFilter, setTimeFilter] = useState<string>('all');
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  const filteredMoments = useMemo(() => {
    return data.filter((moment) => {
      if (budgetFilter !== 'all' && moment.budget !== budgetFilter)
        return false;
      if (durationFilter !== 'all' && moment.duration !== durationFilter)
        return false;
      if (locationFilter !== 'all' && moment.location !== locationFilter)
        return false;
      if (timeFilter !== 'all' && moment.timeOfDay !== timeFilter) return false;
      return true;
    });
  }, [data, budgetFilter, durationFilter, locationFilter, timeFilter]);

  const activeFiltersCount = [
    budgetFilter,
    durationFilter,
    locationFilter,
    timeFilter,
  ].filter((filter) => filter !== 'all').length;

  const clearAllFilters = () => {
    setBudgetFilter('all');
    setDurationFilter('all');
    setLocationFilter('all');
    setTimeFilter('all');
  };

  // TODO: Should eventually handle other collections — dynamically
  // TODO: Uncomment after enabling Stripe
  // if (!hasCoreCollection && pathname === '/browse/core') {
  //   return (
  //     <div className="flex min-h-screen items-center justify-center">
  //       <div className="mx-auto max-w-4xl">
  //         {/* Purchase Prompt Card */}
  //         <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-50/50 p-8 shadow-lg backdrop-blur-sm sm:p-12 md:p-16">
  //           <div className="flex flex-col items-center text-center">
  //             {/* Icon */}
  //             <div className="bg-primary/10 mx-auto mb-6 w-fit rounded-full p-4">
  //               <div className="bg-primary/20 rounded-full p-3">
  //                 <DollarSign className="text-primary h-8 w-8" />
  //               </div>
  //             </div>
  //             {/* Heading */}
  //             <h2 className="mb-4 text-2xl font-bold text-slate-800 sm:text-3xl">
  //               Unlock the Core Collection
  //             </h2>
  //             {/* Description */}
  //             <p className="mb-8 max-w-2xl text-base text-slate-600 sm:text-lg">
  //               To view and explore all the amazing moments in our Core
  //               Collection, you&apos;ll need to purchase the Core Collection.
  //             </p>
  //             {/* Features List */}
  //             <div className="mx-auto mb-8 max-w-2xl">
  //               <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
  //                 <div className="flex items-center gap-4 text-left">
  //                   <div className="flex-shrink-0 rounded-full bg-green-100 p-2">
  //                     <div className="h-3 w-3 rounded-full bg-green-500"></div>
  //                   </div>
  //                   <div>
  //                     <h3 className="font-semibold text-slate-800">
  //                       30+ Curated Moments
  //                     </h3>
  //                   </div>
  //                 </div>

  //                 <div className="flex items-center gap-4 text-left">
  //                   <div className="flex-shrink-0 rounded-full bg-blue-100 p-2">
  //                     <div className="h-3 w-3 rounded-full bg-blue-500"></div>
  //                   </div>
  //                   <div>
  //                     <h3 className="font-semibold text-slate-800">
  //                       Budget Friendly
  //                     </h3>
  //                   </div>
  //                 </div>

  //                 <div className="flex items-center gap-4 text-left">
  //                   <div className="flex-shrink-0 rounded-full bg-purple-100 p-2">
  //                     <div className="h-3 w-3 rounded-full bg-purple-500"></div>
  //                   </div>
  //                   <div>
  //                     <h3 className="font-semibold text-slate-800">
  //                       Intimate Opportunities
  //                     </h3>
  //                   </div>
  //                 </div>

  //                 <div className="flex items-center gap-4 text-left">
  //                   <div className="flex-shrink-0 rounded-full bg-orange-100 p-2">
  //                     <div className="h-3 w-3 rounded-full bg-orange-500"></div>
  //                   </div>
  //                   <div>
  //                     <h3 className="font-semibold text-slate-800">
  //                       Lifetime Access
  //                     </h3>
  //                   </div>
  //                 </div>
  //               </div>
  //             </div>

  //             <div className="relative">
  //               {/* Error Message */}
  //               <AnimatePresence>
  //                 {!state.success && state.message && (
  //                   <motion.div
  //                     initial={{ opacity: 0, y: -10 }}
  //                     animate={{ opacity: 1, y: 0 }}
  //                     exit={{ opacity: 0, y: -10 }}
  //                     className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700"
  //                     role="alert"
  //                     aria-live="polite"
  //                   >
  //                     {state.message}
  //                   </motion.div>
  //                 )}
  //               </AnimatePresence>

  //               <form action={formAction}>
  //                 <input type="hidden" name="price" value={1999} />
  //                 <input type="hidden" name="name" value="Core Collection" />
  //                 <input
  //                   type="hidden"
  //                   name="description"
  //                   value="Access to all moments in the Core Collection"
  //                 />
  //                 <button
  //                   type="submit"
  //                   disabled={isPending}
  //                   className="bg-primary hover:bg-primary-dark transform cursor-pointer rounded-xl px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
  //                   aria-describedby={
  //                     state.message ? 'error-message' : undefined
  //                   }
  //                 >
  //                   {isPending ? (
  //                     <div className="flex items-center justify-center gap-2">
  //                       <Loader2 className="h-5 w-5 animate-spin" />
  //                       <span>Redirecting...</span>
  //                     </div>
  //                   ) : (
  //                     'Purchase Now'
  //                   )}
  //                 </button>
  //               </form>
  //             </div>
  //             {/* Additional Info */}
  //             <p className="mt-6 text-sm text-slate-500">
  //               One-time purchase • Instant access
  //             </p>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <PageContainer className="py-12">
      <div className="min-h-screen p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 space-y-4">
            <h1 className="text-primary font-primary text-4xl font-bold tracking-wider sm:text-5xl">
              Core Collection
            </h1>
            <p className="text-lg text-slate-600">
              Find the perfect moment for you and your partner
            </p>
          </div>

          {/* Mobile Filter Toggle Button */}
          <div className="mb-6 lg:hidden">
            <button
              onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
              className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-100 p-2">
                  <SlidersHorizontal className="h-5 w-5 text-slate-600" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-slate-800">
                    Filter Moments
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {activeFiltersCount > 0 && (
                  <div className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white">
                    {activeFiltersCount}
                  </div>
                )}
              </div>
            </button>
          </div>

          {/* Filter Panel */}
          <div
            className={`mb-8 overflow-hidden transition-all duration-300 ease-out ${
              isFiltersExpanded
                ? 'max-h-none opacity-100'
                : 'max-h-0 opacity-0 lg:max-h-none lg:opacity-100'
            }`}
          >
            <div className="rounded-2xl border border-slate-200/50 bg-gradient-to-br from-slate-50 via-white to-slate-50/50 p-6 shadow-sm backdrop-blur-sm">
              {/* Desktop Header */}
              <div className="mb-6 hidden items-center justify-between lg:flex">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-slate-100 p-3">
                    <SlidersHorizontal className="h-6 w-6 text-slate-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Filter Moments
                    </h2>
                  </div>
                </div>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X className="h-4 w-4" />
                    Clear All
                  </button>
                )}
              </div>

              {/* Mobile Header */}
              <div className="mb-6 flex items-center justify-between lg:hidden">
                <h3 className="text-lg font-bold text-slate-800">
                  Filter Options
                </h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
                  >
                    <X className="h-4 w-4" />
                    Clear
                  </button>
                )}
              </div>

              {/* Filter Grid */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {/* Budget Filter */}
                <div className="group">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-green-100 p-2 transition-colors group-hover:bg-green-200">
                      <DollarSign className="h-4 w-4 text-green-600" />
                    </div>
                    <label className="font-semibold text-slate-700">
                      Budget
                    </label>
                  </div>
                  <Select value={budgetFilter} onValueChange={setBudgetFilter}>
                    <SelectTrigger className="focus:border-primary focus:ring-primary/20 h-12 w-38 border-slate-200 bg-white/80 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm focus:ring-2">
                      <SelectValue placeholder="All" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="Free">Free</SelectItem>
                      <SelectItem value="Low">Low ($)</SelectItem>
                      <SelectItem value="Medium">Medium ($$)</SelectItem>
                      <SelectItem value="High">High ($$$)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Duration Filter */}
                <div className="group">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-blue-100 p-2 transition-colors group-hover:bg-blue-200">
                      <Clock className="h-4 w-4 text-blue-600" />
                    </div>
                    <label className="font-semibold text-slate-700">
                      Duration
                    </label>
                  </div>
                  <Select
                    value={durationFilter}
                    onValueChange={setDurationFilter}
                  >
                    <SelectTrigger className="focus:border-primary focus:ring-primary/20 h-12 w-38 border-slate-200 bg-white/80 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm focus:ring-2">
                      <SelectValue placeholder="Choose Duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="1-2 Hours">1-2 Hours</SelectItem>
                      <SelectItem value="2-3 Hours">2-3 Hours</SelectItem>
                      <SelectItem value="3-4 Hours">3-4 Hours</SelectItem>
                      <SelectItem value="Half Day">Half Day</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Location Filter */}
                <div className="group">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-purple-100 p-2 transition-colors group-hover:bg-purple-200">
                      <MapPin className="h-4 w-4 text-purple-600" />
                    </div>
                    <label className="font-semibold text-slate-700">
                      Location
                    </label>
                  </div>
                  <Select
                    value={locationFilter}
                    onValueChange={setLocationFilter}
                  >
                    <SelectTrigger className="focus:border-primary focus:ring-primary/20 h-12 w-38 border-slate-200 bg-white/80 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm focus:ring-2">
                      <SelectValue placeholder="Choose Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="Indoor">Indoor</SelectItem>
                      <SelectItem value="Outdoor">Outdoor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Time Filter */}
                <div className="group">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="rounded-lg bg-orange-100 p-2 transition-colors group-hover:bg-orange-200">
                      <Sun className="h-4 w-4 text-orange-600" />
                    </div>
                    <label className="font-semibold text-slate-700">
                      Time of Day
                    </label>
                  </div>
                  <Select value={timeFilter} onValueChange={setTimeFilter}>
                    <SelectTrigger className="focus:border-primary focus:ring-primary/20 h-12 w-38 border-slate-200 bg-white/80 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm focus:ring-2">
                      <SelectValue placeholder="Choose Time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="Daytime">Daytime</SelectItem>
                      <SelectItem value="Nighttime">Nighttime</SelectItem>
                      <SelectItem value="Flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Active Filters Summary (Mobile) */}
              {activeFiltersCount > 0 && (
                <div className="mt-6 lg:hidden">
                  <div className="flex flex-wrap gap-2">
                    {budgetFilter !== 'all' && (
                      <div className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                        <DollarSign className="h-3 w-3" />
                        {budgetFilter}
                        <button onClick={() => setBudgetFilter('all')}>
                          <X className="h-3 w-3 hover:text-green-900" />
                        </button>
                      </div>
                    )}
                    {durationFilter !== 'all' && (
                      <div className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                        <Clock name="Clock" className="h-3 w-3" />
                        {durationFilter}
                        <button onClick={() => setDurationFilter('all')}>
                          <X className="h-3 w-3 hover:text-blue-900" />
                        </button>
                      </div>
                    )}
                    {locationFilter !== 'all' && (
                      <div className="flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-sm text-purple-700">
                        <MapPin className="h-3 w-3" />
                        {locationFilter}
                        <button onClick={() => setLocationFilter('all')}>
                          <X className="h-3 w-3 hover:text-purple-900" />
                        </button>
                      </div>
                    )}
                    {timeFilter !== 'all' && (
                      <div className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                        <Sun name="Sun" className="h-3 w-3" />
                        {timeFilter}
                        <button onClick={() => setTimeFilter('all')}>
                          <X className="h-3 w-3 hover:text-orange-900" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Summary */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-slate-800">
                {filteredMoments.length} Moments Found
              </h3>
              {activeFiltersCount > 0 && (
                <div className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                  {activeFiltersCount} filter
                  {activeFiltersCount !== 1 ? 's' : ''} applied
                </div>
              )}
            </div>
          </div>

          {/* Moment Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredMoments.map((moment) => (
              <Link
                key={moment.id}
                href={`/browse/${collection}/${moment.slug}`}
              >
                <Card className="group cursor-pointer gap-0 overflow-hidden border-slate-200 bg-white p-0 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="relative p-0">
                    {/* Image Section with Title Overlay */}
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={moment.image || '/placeholder.svg'}
                        alt={moment.title}
                        fill
                        loading="lazy"
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />

                      {/* Title Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute right-0 bottom-0 left-0 p-2 px-4">
                        <h3 className="font-glory text-2xl font-bold text-white drop-shadow-lg transition-colors group-hover:text-white/90">
                          {moment.title}
                        </h3>
                      </div>
                    </div>

                    {/* Content Section with description */}
                    <div className="space-y-4 bg-white p-4">
                      {/* Description */}
                      <p className="line-clamp-3 text-sm leading-relaxed text-slate-700">
                        {moment.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {generateTags(moment).map((tag, index) => (
                          <div
                            key={index}
                            className={`flex items-center rounded-full px-2.5 py-1 text-xs ${getTagColors(tag.label)}`}
                          >
                            <DynamicIcon
                              name={tag.iconName}
                              className="h-3 w-3"
                            />
                            <span className="ml-1 font-medium">
                              {tag.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                      <div className="bg-primary hover:bg-primary-dark scale-95 transform rounded-lg px-8 py-3 text-lg font-semibold text-white shadow-lg transition-transform duration-300 group-hover:scale-100">
                        View Details
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {filteredMoments.length === 0 && (
            <div className="py-12 text-center">
              <div className="mx-auto mb-4 w-fit rounded-full bg-slate-100 p-6">
                <Search className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-primary text-lg font-semibold">
                No moments match your current filters.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Try adjusting your search criteria or clearing some filters.
              </p>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="bg-primary hover:bg-primary-dark mt-4 rounded-lg px-6 py-2 text-white transition-colors"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
