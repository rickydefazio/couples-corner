'use client';

import { BookOpen, Heart, Home, Plane, Plus, X } from 'lucide-react';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export const defaultEvents: TimelineEvent[] = [
  {
    id: 'first-date',
    date: '2022-07-30',
    title: 'First Date',
    description:
      'We met at Barnes and Noble. Exploring the store together until we found a cozy corner to sit and talk. We decided to go to a local ice rink. We skated and laughed, and we knew we had to see each other again.',
    icon: <BookOpen size={12} className="text-white" />,
  },
  {
    id: 'first-trip',
    date: '2022-09-08',
    title: 'First Vacation Together',
    description: 'Our trip to the waterpark. We had a great time together.',
    icon: <Plane size={12} className="text-white" />,
  },
  {
    id: 'moved-in',
    date: '2023-09-01',
    title: 'Moved In Together',
    description:
      'Combining our lives into one home. So many boxes, but worth every minute.',
    icon: <Home size={12} className="text-white" />,
  },
];

export interface TimelineEvent {
  id: string;
  date: string; // ISO date string
  title: string;
  description: string;
  icon?: React.ReactNode; // Custom icon for each event
}

export default function TimelinePage() {
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  // Sort events by date
  const sortedEvents = [...defaultEvents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const toggleEvent = (eventId: string) => {
    if (expandedEventId === eventId) {
      setExpandedEventId(null);
    } else {
      setExpandedEventId(eventId);
    }
  };

  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <>
      <div className="py-8">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-primary text-primary py-2 text-center text-4xl leading-normal sm:text-5xl"
        >
          Your Love Story
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-8 px-2 py-4 text-center text-gray-500 sm:text-lg"
        >
          Every special moment deserves to be remembered and celebrated.
        </motion.p>

        <div className="my-10">
          {!isFormOpen ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsFormOpen(true)}
              className="bg-primary hover:bg-primary-dark mx-auto flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-white shadow-md"
            >
              <Plus size={18} />
              <span>Add Special Moment</span>
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-primary text-xl font-bold">
                  Add New Moment
                </h3>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="hover:text-primary cursor-pointer text-gray-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <form>
                <div className="mb-4">
                  <label
                    htmlFor="title"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    className="focus:border-primary focus:ring-primary block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none"
                    placeholder="First Kiss, Anniversary, etc."
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="date"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    className="focus:border-primary focus:ring-primary block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none"
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="description"
                    className="mb-1 block text-sm font-medium text-gray-700"
                  >
                    Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={3}
                    className="focus:border-primary focus:ring-primary block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none"
                    placeholder="Share what made this moment special..."
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    className="mr-2 cursor-pointer rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-primary hover:bg-primary-dark cursor-pointer rounded-md px-4 py-2 text-white"
                  >
                    Save Moment
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline Center Line */}
          <div className="from-primary/30 via-primary to-primary/30 absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b"></div>

          {/* Timeline Events */}
          {sortedEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative mb-12 flex ${
                index % 2 === 0 ? 'justify-end' : 'justify-start'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute top-0 left-1/2 -mt-1 -translate-x-1/2">
                <div className="bg-primary flex h-6 w-6 items-center justify-center rounded-full border-4 border-white shadow-md">
                  {event.icon || <Heart size={12} className="text-white" />}
                </div>
              </div>

              {/* Event Card */}
              <motion.div
                className={`w-5/12 rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg ${
                  index % 2 === 0 ? 'mr-8' : 'ml-8'
                }`}
                whileHover={{ y: -4 }}
              >
                <div
                  className="group cursor-pointer"
                  onClick={() => toggleEvent(event.id)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-primary group-hover:text-primary-dark text-xl font-bold transition-colors">
                      {event.title}
                    </h3>
                    {expandedEventId === event.id ? (
                      <ChevronUp size={20} className="text-primary" />
                    ) : (
                      <ChevronDown size={20} className="text-primary" />
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-500">
                    {formatDate(event.date)}
                  </p>
                </div>

                {/* Expanded Content */}
                {expandedEventId === event.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pt-3"
                  >
                    <p className="text-gray-700">{event.description}</p>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
