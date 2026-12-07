import { renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocalDateBounds } from '@/hooks/useLocalDateBounds';

function DateInput() {
  const { min, max } = useLocalDateBounds(100);
  return <input type="date" min={min} max={max} />;
}

describe('useLocalDateBounds', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // 9:05 PM local time, the evening window where UTC is already on the next day
    vi.setSystemTime(new Date(2026, 11, 6, 21, 5));
  });

  afterEach(vi.useRealTimers);

  it('omits bounds during server rendering so hydration cannot mismatch', () => {
    const html = renderToString(<DateInput />);

    expect(html).not.toContain('min=');
    expect(html).not.toContain('max=');
  });

  it('returns local-date bounds after mount', () => {
    const { result } = renderHook(() => useLocalDateBounds(100));

    expect(result.current).toEqual({ min: '1926-12-06', max: '2026-12-06' });
  });
});
