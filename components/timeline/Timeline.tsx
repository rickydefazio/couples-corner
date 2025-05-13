'use client';

import Modal from '@/components/Modal';
import { AddEventButton } from '@/components/timeline/AddEventButton';
import { EventForm } from '@/components/timeline/EventForm';
import { Header } from '@/components/timeline/Header';
import { TimelineEvent } from '@/components/timeline/TimelineEvent';
import { timelineEvents, TimelineEventType } from '@/data/timeline';

import { useState } from 'react';

export const Timeline = () => {
  const [events, setEvents] = useState<TimelineEventType[]>(timelineEvents);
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
