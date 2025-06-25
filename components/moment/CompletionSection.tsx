'use client';

import {
  completeMoment,
  CompleteMomentFormState,
} from '@/app/actions/completeMoment';
import CompletionButton from '@/components/moment/CompletionButton';
import CompletionModal from '@/components/moment/CompletionModal';
import { useCoupleContext } from '@/contexts/CoupleContext';
import { useConfettiFireworks } from '@/hooks/useConfettiFireworks';
import { useActionState, useRef, useState } from 'react';

const INITIAL_STATE: CompleteMomentFormState = {
  success: false,
  message: '',
};

export default function CompletionSection({ momentId }: { momentId: string }) {
  const coupleContext = useCoupleContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleRatingClick = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const [state, formAction, isPending] = useActionState(
    (prevState: CompleteMomentFormState, formData: FormData) =>
      completeMoment(coupleContext, momentId, prevState, formData),
    INITIAL_STATE
  );

  const buttonRef = useRef<HTMLButtonElement>(null);
  const triggerConfetti = useConfettiFireworks(buttonRef);

  const handleButtonClick = () => {
    triggerConfetti();
    handleOpenModal();
  };

  return (
    <>
      <CompletionButton onComplete={handleButtonClick} buttonRef={buttonRef} />

      <CompletionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        rating={rating}
        onRatingChange={handleRatingClick}
        feedback={feedback}
        onFeedbackChange={setFeedback}
        hoveredRating={hoveredRating}
        onRatingHover={setHoveredRating}
        onRatingLeave={() => setHoveredRating(0)}
        formAction={formAction}
        isPending={isPending}
        state={state}
      />
    </>
  );
}
