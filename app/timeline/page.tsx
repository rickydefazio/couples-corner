'use client';

import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Heart,
  Home,
  Plane,
  Plus,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useReducer } from 'react';

// Types
export interface TimelineEvent {
  id: string;
  date: string; // ISO date string
  title: string;
  description: string;
  icon?: React.ReactNode; // Custom icon for each event
}

interface TimelineState {
  events: TimelineEvent[];
  expandedEventId: string | null;
  isFormOpen: boolean;
  newEvent: Partial<TimelineEvent>;
}

type TimelineAction =
  | { type: 'TOGGLE_EVENT'; payload: string }
  | { type: 'TOGGLE_FORM' }
  | { type: 'UPDATE_NEW_EVENT'; payload: { field: string; value: string } }
  | { type: 'ADD_EVENT' }
  | { type: 'RESET_FORM' };

// Sample data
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

// Utility functions
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

const generateId = (title: string): string => {
  return title.toLowerCase().replace(/\s+/g, '-');
};

// Reducer for managing state
const timelineReducer = (
  state: TimelineState,
  action: TimelineAction
): TimelineState => {
  switch (action.type) {
    case 'TOGGLE_EVENT':
      return {
        ...state,
        expandedEventId:
          state.expandedEventId === action.payload ? null : action.payload,
      };
    case 'TOGGLE_FORM':
      return {
        ...state,
        isFormOpen: !state.isFormOpen,
        newEvent: !state.isFormOpen ? {} : state.newEvent,
      };
    case 'UPDATE_NEW_EVENT':
      return {
        ...state,
        newEvent: {
          ...state.newEvent,
          [action.payload.field]: action.payload.value,
        },
      };
    case 'ADD_EVENT':
      const newEvent: TimelineEvent = {
        id: generateId(state.newEvent.title || ''),
        date: state.newEvent.date || new Date().toISOString().split('T')[0],
        title: state.newEvent.title || 'Untitled Event',
        description: state.newEvent.description || '',
        icon: <Heart size={12} className="text-white" />,
      };
      return {
        ...state,
        events: [...state.events, newEvent],
        isFormOpen: false,
        newEvent: {},
      };
    case 'RESET_FORM':
      return {
        ...state,
        newEvent: {},
      };
    default:
      return state;
  }
};

// Main Component
export default function TimelinePage() {
  const [state, dispatch] = useReducer(timelineReducer, {
    events: defaultEvents,
    expandedEventId: null,
    isFormOpen: false,
    newEvent: {},
  });

  // Sort events by date (newest first)
  const sortedEvents = [...state.events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.newEvent.title || !state.newEvent.date) return;
    dispatch({ type: 'ADD_EVENT' });
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    dispatch({ type: 'UPDATE_NEW_EVENT', payload: { field, value } });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Header />

      {!state.isFormOpen ? (
        <AddEventButton onClick={() => dispatch({ type: 'TOGGLE_FORM' })} />
      ) : (
        <EventForm
          newEvent={state.newEvent}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={() => dispatch({ type: 'TOGGLE_FORM' })}
        />
      )}

      <Timeline
        events={sortedEvents}
        expandedEventId={state.expandedEventId}
        toggleEvent={(id) => dispatch({ type: 'TOGGLE_EVENT', payload: id })}
      />
    </div>
  );
}

// Sub-components for better organization
const Header = () => (
  <>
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
  </>
);

const AddEventButton = ({ onClick }: { onClick: () => void }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className="bg-primary hover:bg-primary-dark mx-auto flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-white shadow-md"
    aria-label="Add new moment"
  >
    <Plus size={18} />
    <span>Add Special Moment</span>
  </motion.button>
);

interface EventFormProps {
  newEvent: Partial<TimelineEvent>;
  onInputChange: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

const EventForm = ({
  newEvent,
  onInputChange,
  onSubmit,
  onCancel,
}: EventFormProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="mx-auto max-w-md rounded-lg bg-white p-6 shadow-lg"
  >
    <div className="mb-4 flex items-center justify-between">
      <h3 className="text-primary text-xl font-bold">Add New Moment</h3>
      <button
        onClick={onCancel}
        className="hover:text-primary cursor-pointer text-gray-500 transition-colors"
        aria-label="Close form"
      >
        <X size={20} />
      </button>
    </div>

    <form onSubmit={onSubmit}>
      <div className="mb-4">
        <label
          htmlFor="title"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={newEvent.title || ''}
          onChange={(e) => onInputChange('title', e.target.value)}
          required
          className="focus:ring-primary focus:border-primary block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none"
          placeholder="First Kiss, Anniversary, etc."
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="date"
          className="mb-1 block text-sm font-medium text-gray-700"
        >
          Date <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={newEvent.date || ''}
          onChange={(e) => onInputChange('date', e.target.value)}
          required
          className="focus:ring-primary focus:border-primary block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none"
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
          value={newEvent.description || ''}
          onChange={(e) => onInputChange('description', e.target.value)}
          rows={3}
          className="focus:ring-primary focus:border-primary block w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none"
          placeholder="Share what made this moment special..."
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onCancel}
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
);

interface TimelineProps {
  events: TimelineEvent[];
  expandedEventId: string | null;
  toggleEvent: (id: string) => void;
}

const Timeline = ({ events, expandedEventId, toggleEvent }: TimelineProps) => (
  <div className="relative mx-auto mt-12 max-w-3xl">
    {/* Timeline Center Line */}
    <div className="from-primary/30 via-primary to-primary/30 absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b"></div>

    {/* Timeline Events */}
    {events.map((event, index) => (
      <TimelineEvent
        key={event.id}
        event={event}
        index={index}
        isExpanded={expandedEventId === event.id}
        toggleEvent={toggleEvent}
      />
    ))}
  </div>
);

interface TimelineEventProps {
  event: TimelineEvent;
  index: number;
  isExpanded: boolean;
  toggleEvent: (id: string) => void;
}

const TimelineEvent = ({
  event,
  index,
  isExpanded,
  toggleEvent,
}: TimelineEventProps) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`relative mb-12 flex ${
        isEven ? 'md:justify-end' : 'md:justify-start'
      } flex-col justify-end md:flex-row`}
    >
      {/* Timeline Dot */}
      <div className="absolute top-4 left-1/2 -mt-1 -translate-x-1/2 md:top-16">
        <div className="bg-primary flex h-6 w-6 items-center justify-center rounded-full border-4 border-white shadow-md">
          {event.icon || <Heart size={12} className="text-white" />}
        </div>
      </div>

      {/* Event Card */}
      <motion.div
        className={`relative top-8 w-full rounded-lg bg-white p-4 shadow-md transition-all duration-300 hover:shadow-lg md:top-16 md:w-5/12 ${
          isEven ? 'md:mr-8' : 'md:ml-8'
        } mt-4 md:mt-0`}
        whileHover={{ y: -4 }}
      >
        <div
          className="group cursor-pointer"
          onClick={() => toggleEvent(event.id)}
          aria-expanded={isExpanded}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggleEvent(event.id);
            }
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-primary group-hover:text-primary-dark text-xl font-bold transition-colors">
              {event.title}
            </h3>
            {isExpanded ? (
              <ChevronUp size={16} className="text-primary" />
            ) : (
              <ChevronDown size={16} className="text-primary" />
            )}
          </div>
          <p className="mt-1 text-sm text-gray-500">{formatDate(event.date)}</p>
        </div>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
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
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
