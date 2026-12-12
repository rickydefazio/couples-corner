'use client';

import CompletionButton from '@/components/moment/CompletionButton';
import { useCoupleContext } from '@/contexts/CoupleContext';
import { useConfettiFireworks } from '@/hooks/useConfettiFireworks';
import { useSupabaseClient } from '@/lib/supabase/useSupabaseClient';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

export default function CompletionSection({ momentId }: { momentId: string }) {
  const router = useRouter();
  const [isCompleting, setIsCompleting] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const triggerConfetti = useConfettiFireworks(buttonRef);
  const supabase = useSupabaseClient();
  const couple = useCoupleContext();

  const handleButtonClick = async () => {
    if (isCompleting) return; // Prevent double submissions

    setIsCompleting(true);
    triggerConfetti();

    try {
      // Get existing moment history entry
      const { data: existingEntry } = await supabase
        .from('moment_history')
        .select('times_completed')
        .eq('couple_id', couple.id)
        .eq('moment_id', momentId)
        .single();

      const newTimesCompleted = existingEntry
        ? existingEntry.times_completed + 1
        : 1;

      // Upsert the moment history entry
      const { error: momentHistoryError } = await supabase
        .from('moment_history')
        .upsert(
          {
            couple_id: couple.id,
            moment_id: momentId,
            times_completed: newTimesCompleted,
          },
          {
            onConflict: 'couple_id, moment_id',
          }
        )
        .select()
        .single();

      if (momentHistoryError) {
        console.error('Error saving moment history:', momentHistoryError);
        setIsCompleting(false);
        return;
      }

      // Update the couple's total moments completed
      const { error: coupleUpdateError } = await supabase
        .from('couples')
        .update({
          total_moments_completed: couple.totalMomentsCompleted + 1,
        })
        .eq('id', couple.id)
        .single();

      if (coupleUpdateError) {
        console.error(
          'Error updating couple total moments completed:',
          coupleUpdateError
        );
        setIsCompleting(false);
        return;
      }

      // Success! Navigate to dashboard after a brief delay to let confetti play
      setTimeout(() => {
        router.push('/dashboard');
        // Refresh the shared layout's couple data after the Supabase update.
        router.refresh();
      }, 1500);
    } catch (error) {
      console.error('Error completing moment:', error);
      setIsCompleting(false);
    }
  };

  return (
    <>
      <CompletionButton
        onComplete={handleButtonClick}
        buttonRef={buttonRef}
        isCompleting={isCompleting}
      />
    </>
  );
}
