'use client';

import AnimatedText from '@/components/AnimatedText';
import AddMemoryButton from '@/components/memories/AddMemoryButton';
import { memoryData } from '@/data/memories';
import { Award, Calendar, Filter, MapPin, Plus, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export default function Memories() {
  const [isFiltering, setIsFiltering] = useState(false);

  const handleAddMemory = () => {
    console.log('Open add memory modal');
  };

  return (
    <section>
      <h1 className="font-primary text-primary mb-4 text-5xl leading-normal font-medium text-shadow-md md:text-6xl">
        <AnimatedText text="Your Love Story" />
      </h1>

      <p className="mb-8 px-2 py-4 text-center text-lg text-slate-500 md:text-xl">
        Every special moment deserves to be remembered and celebrated.
      </p>

      <div>
        {/* Controls */}
        <div className="mb-6 rounded-xl bg-white px-4 py-4 shadow-sm sm:px-6">
          <div className="flex flex-nowrap items-center justify-between gap-4">
            <div className="relative w-90 shrink">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search memories..."
                className="focus:ring-primary focus:border-primary w-full rounded-full border border-slate-200 py-2 pr-4 pl-10 text-sm"
              />
            </div>

            <div className="flex flex-nowrap gap-2">
              <button
                onClick={() => setIsFiltering(!isFiltering)}
                className={`inline-flex items-center rounded-full border px-3 py-2 text-sm font-medium ${
                  isFiltering
                    ? 'border-primary bg-primary-lightest text-primary'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Filter className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">Filter</span>
              </button>
              <button className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                <Calendar className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">Date</span>
              </button>
              <button
                onClick={handleAddMemory}
                className="bg-primary hover:bg-primary-dark hidden items-center rounded-full px-3 py-2 text-sm font-medium text-white lg:inline-flex"
              >
                <Plus className="mr-2 h-4 w-4" />
                New Memory
              </button>
            </div>
          </div>

          {/* Filter options - collapsible */}
          <AnimatePresence>
            {isFiltering && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-4 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-2">
                    <button className="bg-primary-lightest text-primary rounded-full px-3 py-1.5 text-xs">
                      Romantic
                    </button>
                    <button className="hover:bg-primary-lightest hover:text-primary rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                      Travel
                    </button>
                    <button className="hover:bg-primary-lightest hover:text-primary rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                      Milestones
                    </button>
                    <button className="hover:bg-primary-lightest hover:text-primary rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                      Challenges
                    </button>
                    <button className="hover:bg-primary-lightest hover:text-primary rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                      Favorites
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Memory cards grid */}
        <div className="mb-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {memoryData.map((memory) => (
              <div
                key={memory.id}
                className="overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md"
              >
                <div className="relative">
                  <img
                    src={memory.image}
                    alt={memory.title}
                    className="h-40 w-full object-cover"
                  />
                  {/* {memory.isChallenge && (
                  <div className="bg-secondary absolute top-3 left-3 rounded-full px-2 py-1 text-xs font-medium text-white">
                    Challenge
                  </div>
                )} */}
                  {/* {memory.isFavorite && (
                  <div className="absolute top-3 right-3">
                    <Star className="text-tertiary fill-tertiary h-5 w-5" />
                  </div>
                )} */}

                  <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <h3 className="font-writing line-clamp-1 text-xl font-bold text-white text-shadow-sm">
                      {memory.title}
                    </h3>
                    <p className="text-xs text-white/80">{memory.date}</p>
                  </div>
                </div>

                <div className="p-3">
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                    {memory.description}
                  </p>

                  <div className="mt-3 flex items-center text-xs text-slate-500">
                    <MapPin className="mr-1 h-3 w-3" />
                    {memory.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <AddMemoryButton />

        {/* Year in Review call-to-action */}
        <div className="to-primary-lighest from-primary mb-10 rounded-xl bg-gradient-to-r p-6 text-white shadow-md">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center">
                <Award className="mr-2 h-6 w-6" />
                <h3 className="font-primary text-xl font-semibold">
                  2024 Year in Review
                </h3>
              </div>
              <p className="mt-2 max-w-lg">
                Relive your favorite moments from last year with our beautifully
                crafted summary.
              </p>
            </div>
            <button className="bg-primary hover:bg-primary-dark rounded-lg px-6 py-3 font-medium text-white transition-colors">
              View Memories
            </button>
          </div>
        </div>

        {/* Coming Soon Celebration Ideas */}
        <div className="to-primary-lightest border-primary-lightest mb-10 rounded-xl border bg-gradient-to-br from-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-primary text-primary-dark text-xl font-semibold">
                Anniversary Coming Up!
              </h3>
              <p className="mt-1 text-slate-600">
                Your 2-year anniversary is in 10 days. Explore celebration
                ideas!
              </p>
            </div>
            <button className="bg-primary hover:bg-primary-dark rounded-lg px-4 py-2 text-sm text-white">
              View Ideas
            </button>
          </div>
        </div>
      </div>

      <AddMemoryButton />
    </section>
  );
}
