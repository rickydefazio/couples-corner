'use client';

import CompletionButton from '@/components/moment/CompletionButton';
import { useConfettiFireworks } from '@/hooks/useConfettiFireworks';
import { useSupabaseClient } from '@/lib/supabase/useSupabaseClient';
import { SignInButton, useSession } from '@clerk/nextjs';
import { LockIcon } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

const errors = {
  rejected: 'We couldn’t save this moment. Please try again.',
  review:
    'Your capture counts need review. Please contact support before trying again.',
  unconfirmed:
    'We couldn’t confirm the save. Check your dashboard total before trying again.',
};

type Status = 'idle' | 'saving' | 'saved' | keyof typeof errors;

export default function CompletionSection({ momentId }: { momentId: string }) {
  const { isLoaded, isSignedIn } = useSession();
  const pathname = usePathname();

  if (!isLoaded) return null;
  if (isSignedIn) return <SignedInCapture momentId={momentId} />;

  return (
    <div className="flex justify-center pt-2">
      <SignInButton forceRedirectUrl={pathname}>
        <button
          type="button"
          className="group my-2 flex cursor-pointer items-center gap-3 rounded-full border border-rose-200 bg-rose-50 px-6 py-4 font-bold text-rose-800 shadow-sm transition-colors hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-600"
        >
          <span>
            <span className="sr-only group-hover:not-sr-only group-focus-visible:not-sr-only pointer-coarse:not-sr-only">
              Log In to
            </span>{' '}
            Capture Moment
          </span>
          <LockIcon aria-hidden="true" className="h-5 w-5 shrink-0" />
        </button>
      </SignInButton>
    </div>
  );
}

function SignedInCapture({ momentId }: { momentId: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>('idle');
  const buttonRef = useRef<HTMLButtonElement>(null);
  const triggerConfetti = useConfettiFireworks(buttonRef);
  const supabase = useSupabaseClient();
  const busy = status === 'saving' || status === 'saved';

  const showDashboard = useCallback(() => {
    router.push('/dashboard');
    router.refresh();
  }, [router]);

  useEffect(() => {
    if (status !== 'saved') return;
    const timer = setTimeout(showDashboard, 1500);
    return () => clearTimeout(timer);
  }, [showDashboard, status]);

  const handleButtonClick = async () => {
    if (busy) return;
    setStatus('saving');

    try {
      const {
        data,
        error,
        status: httpStatus,
      } = await supabase.rpc('capture_moment', { p_moment_id: momentId });

      if (error?.code === 'PCC01') {
        setStatus('review');
        return;
      }
      if (error || data !== true) {
        setStatus(
          httpStatus >= 400 && httpStatus < 500 ? 'rejected' : 'unconfirmed'
        );
        return;
      }
    } catch {
      // A lost response can follow a successful commit. Never retry automatically.
      setStatus('unconfirmed');
      return;
    }

    setStatus('saved');
    triggerConfetti();
  };

  return (
    <>
      <CompletionButton
        onComplete={handleButtonClick}
        buttonRef={buttonRef}
        status={busy ? status : 'idle'}
      />
      {!busy && status !== 'idle' && (
        <p role="alert" className="text-center text-sm text-red-700">
          {errors[status]}
          {status === 'unconfirmed' && (
            <button
              type="button"
              className="ml-1 cursor-pointer underline"
              onClick={showDashboard}
            >
              View dashboard
            </button>
          )}
        </p>
      )}
    </>
  );
}
