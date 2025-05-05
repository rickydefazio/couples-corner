'use client';

import Modal from '@/components/Modal';
import { AddEventButton } from '@/components/timeline/AddEventButton';
import { EventForm } from '@/components/timeline/EventForm';
import { Header } from '@/components/timeline/Header';
import { getCategoryIcon } from '@/components/timeline/utils';
import { TimelineEvent } from './TimelineEvent';

import { useId, useReducer } from 'react';

export interface TimelineEventType {
  id: string;
  date: string; // ISO date string
  title: string;
  category: string;
  description: string;
}

interface TimelineState {
  events: TimelineEventType[];
  expandedEventId: string | null;
  isFormOpen: boolean;
  newEvent: Partial<TimelineEventType>;
}

type TimelineAction =
  | { type: 'TOGGLE_EVENT'; payload: string }
  | { type: 'TOGGLE_FORM'; payload: string }
  | { type: 'UPDATE_NEW_EVENT'; payload: { field: string; value: string } }
  | { type: 'ADD_EVENT'; payload: string }
  | { type: 'RESET_FORM'; payload: string };

export const timelineReducer = (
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
        newEvent: !state.isFormOpen ? { id: action.payload } : state.newEvent,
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
      const newEvent = {
        id: state.newEvent.id || action.payload,
        date: state.newEvent.date || new Date().toISOString().split('T')[0],
        title: state.newEvent.title || '',
        category: state.newEvent.category || '',
        description: state.newEvent.description || '',
        icon: getCategoryIcon(state.newEvent.category || ''),
      };
      return {
        ...state,
        events: [...state.events, newEvent],
        isFormOpen: false,
        newEvent: { id: action.payload },
      };
    case 'RESET_FORM':
      return {
        ...state,
        newEvent: { id: action.payload },
      };
    default:
      return state;
  }
};

export const defaultEvents: TimelineEventType[] = [
  {
    id: 'first-date',
    date: '2022-07-30',
    title: 'First Date',
    category: 'romantic',
    description:
      'We met at Barnes and Noble. Exploring the store together until we found a cozy corner to sit and talk. We decided to go to a local ice rink. We skated and laughed, and we knew we had to see each other again.',
  },
  {
    id: 'first-trip',
    date: '2022-09-08',
    title: 'First Vacation Together',
    category: 'travel',
    description: 'Our trip to the waterpark. We had a great time together.',
  },
  {
    id: 'moved-in',
    date: '2023-09-01',
    title: 'Moved In Together',
    category: 'family',
    description:
      'Combining our lives into one home. So many boxes, but worth every minute.',
  },
];

export const Timeline = () => {
  // Create base ID prefix for this component instance
  const idPrefix = useId();

  // Function to generate unique IDs with the prefix
  const generateId = () =>
    `${idPrefix}-${Math.random().toString(36).substring(2, 9)}`;

  const [state, dispatch] = useReducer(timelineReducer, {
    events: defaultEvents,
    expandedEventId: null,
    isFormOpen: false,
    newEvent: { id: generateId() },
  });

  // Sort events by date (newest first)
  const sortedEvents = [...state.events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.newEvent.title || !state.newEvent.date) return;
    dispatch({ type: 'ADD_EVENT', payload: generateId() });
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    dispatch({ type: 'UPDATE_NEW_EVENT', payload: { field, value } });
  };

  // Toggle the add event modal
  const toggleModal = () => {
    dispatch({ type: 'TOGGLE_FORM', payload: generateId() });
  };

  return (
    <>
      <Header />

      <AddEventButton
        onClick={() => dispatch({ type: 'TOGGLE_FORM', payload: generateId() })}
      />

      <Modal
        isOpen={state.isFormOpen}
        onClose={toggleModal}
        title="Add New Moment"
      >
        <EventForm
          newEvent={state.newEvent}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={toggleModal}
        />
      </Modal>

      <div className="relative mx-auto max-w-3xl px-4 pb-20">
        {/* Timeline Center Line */}
        <div className="from-primary/30 via-primary to-primary/5 absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-gradient-to-b"></div>

        {sortedEvents.map((event, index) => (
          <TimelineEvent
            key={event.id}
            event={event}
            index={index}
            isExpanded={state.expandedEventId === event.id}
            toggleEvent={() =>
              dispatch({ type: 'TOGGLE_EVENT', payload: event.id })
            }
          />
        ))}
      </div>
    </>
  );
};
