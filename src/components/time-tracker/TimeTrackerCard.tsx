'use client';

import { motion } from 'motion/react';
import { useRef, useState } from 'react';

import Modal from '@/components/Modal';
import TimeBoxContainer from '@/components/time-tracker/TimeBoxContainer';
import TimeHeading from '@/components/time-tracker/TimeHeading';
import { useRelationship } from '@/contexts/RelationshipContext';
import { useConfettiEffect } from '@/hooks/useConfettiEffect';

interface TimeTrackerCardProps {
  startDate?: string;
}

export default function TimeTrackerCard() {
  // Use the context if no prop is provided
  const { startDate } = useRelationship();

  const [isTriggered, setIsTriggered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const buttonRef = useRef(null);

  useConfettiEffect(buttonRef, isTriggered);

  const handleOpenModal = () => {
    setIsTriggered(true);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsTriggered(false);
  };

  return (
    <div className="relative mb-14 overflow-hidden rounded-3xl bg-gradient-to-br from-white to-red-50 p-8 shadow-lg sm:mb-16 md:mb-18 md:p-12 lg:mb-20 xl:mb-22">
      <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-red-100/50"></div>
      <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-red-100/50"></div>

      <div className="relative flex flex-col items-center justify-center p-2">
        <TimeHeading />

        <TimeBoxContainer startDate={startDate} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8"
        >
          <button
            ref={buttonRef}
            onClick={handleOpenModal}
            className="bg-primary hover:bg-primary-dark inline-flex h-10 cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg active:scale-95"
          >
            Share Your Love Story
          </button>
        </motion.div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Share Your Love Story"
      >
        <div className="space-y-4 py-2">
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-gray-700 dark:text-gray-300"
          >
            Share the love story with friends and family!
          </motion.p>
          {/* Add your share functionality here */}
        </div>
      </Modal>
    </div>
  );
}
