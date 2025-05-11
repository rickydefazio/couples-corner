'use client';

import Modal from '@/components/Modal';
import { AddEventButton } from '@/components/timeline/AddEventButton';
import { EventForm } from '@/components/timeline/EventForm';
import { Header } from '@/components/timeline/Header';
import { TimelineEvent } from '@/components/timeline/TimelineEvent';

import { useState } from 'react';

export interface TimelineEventType {
  id: string;
  date: string; // ISO date string
  title: string;
  category: string;
  description: string;
}

export const defaultEvents: TimelineEventType[] = [
  {
    id: '1',
    date: '2022-07-30',
    title: 'First Date',
    category: 'romantic',
    description:
      'We met at Barnes and Noble. Exploring the store together until we found a cozy corner to sit and talk. We decided to go to a local ice rink. We skated and laughed, and we knew we had to see each other again.',
  },
  {
    id: '2',
    date: '2022-09-08',
    title: 'First Vacation Together',
    category: 'travel',
    description: 'Our trip to the waterpark. We had a great time together.',
  },
  {
    id: '3',
    date: '2023-09-01',
    title: 'Moved In Together',
    category: 'family',
    description:
      'Combining our lives into one home. So many boxes, but worth every minute.',
  },
];

export const Timeline = () => {
  const [events, setEvents] = useState<TimelineEventType[]>(defaultEvents);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<TimelineEventType>>({});

  // Sort events by date (newest first)
  const sortedEvents = [...events].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newEvent.title || !newEvent.date) return;

    const eventToAdd: TimelineEventType = {
      id: Math.random().toString(),
      date: newEvent.date,
      title: newEvent.title,
      category: newEvent.category || '',
      description: newEvent.description || '',
    };

    setEvents([...events, eventToAdd]);
    setIsFormOpen(false);
    setNewEvent({});
  };

  // Handle form input changes
  const handleInputChange = (field: string, value: string) => {
    setNewEvent((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Toggle the add event modal
  const toggleModal = () => {
    setIsFormOpen(!isFormOpen);

    if (!isFormOpen) {
      setNewEvent({});
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Header />

      <div className="relative mx-auto max-w-3xl px-4 py-16">
        <AddEventButton onClick={toggleModal} />
        {/* Timeline Center Line */}
        <div className="bg-primary/30 absolute top-0 bottom-0 left-4 h-full w-0.5 -translate-x-1/2"></div>

        {sortedEvents.map((event, index) => (
          <TimelineEvent event={event} index={index} key={event.id} />
        ))}

        {/* No events message */}
        {events.length === 0 && (
          <div className="ml-6 rounded-xl border border-slate-100 bg-white/80 px-4 py-12 text-center shadow-sm backdrop-blur-sm">
            <p className="text-slate-500">No moments added yet.</p>
            <p className="text-slate-500">
              Start creating your love story by adding a special moment.
            </p>
          </div>
        )}
      </div>

      <Modal isOpen={isFormOpen} onClose={toggleModal} title="Add New Moment">
        <EventForm
          newEvent={newEvent}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
          onCancel={toggleModal}
        />
      </Modal>
    </div>
  );
};
