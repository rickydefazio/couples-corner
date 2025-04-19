import React from 'react';
import { LockIcon } from '@/components/Icons';

export default function PremiumOverlay() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-slate-900/50 p-6 text-center text-white backdrop-blur-sm">
      <LockIcon size={32} />
      <h4 className="mt-2 text-lg font-bold">Premium Challenge</h4>
      <p className="mt-1 text-sm text-white/80">
        Upgrade to unlock this and other premium challenges
      </p>
      <button className="bg-primary hover:bg-primary-dark mt-4 cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-transform hover:-translate-y-1 active:scale-95">
        Upgrade Today
      </button>
    </div>
  );
}
