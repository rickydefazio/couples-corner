'use client';

import { useEffect, useRef } from 'react';

export default function useScrollLock(isLocked: boolean) {
  const previousBodyOverflowRef = useRef<string>('');

  useEffect(() => {
    if (isLocked) {
      // Save current body overflow style
      const originalOverflow = window.getComputedStyle(document.body).overflow;
      previousBodyOverflowRef.current = originalOverflow;

      // Apply scroll lock
      document.body.style.overflow = 'hidden';

      return () => {
        // Restore original overflow
        document.body.style.overflow = previousBodyOverflowRef.current;
      };
    }
  }, [isLocked]);
}
