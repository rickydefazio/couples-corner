import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useTimeTracking } from '@/hooks/useTimeTracking';

describe('useTimeTracking', () => {
  // Mock console.error to avoid polluting test output
  const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

  const startDateStr = '2022-07-30';
  const mockTodayYear = 2025;
  const mockTodayMonth = 0; // January (0-indexed)
  const mockTodayDay = 26;
  const mockTodayHour = 0;
  const mockTodayMinute = 0;
  const mockTodaySecond = 0;

  beforeEach(() => {
    consoleSpy.mockClear();
    vi.useFakeTimers();

    // Set a consistent date to simulate today for testing: January 26, 2025
    vi.setSystemTime(
      new Date(
        mockTodayYear,
        mockTodayMonth,
        mockTodayDay,
        mockTodayHour,
        mockTodayMinute,
        mockTodaySecond
      )
    );
  });

  afterEach(vi.useRealTimers);

  it('should calculate dateTimeData for valid dates', () => {
    const { result } = renderHook(() => useTimeTracking(startDateStr));

    expect(result.current.dateTimeData).not.toBeNull();

    const { dateTimeData } = result.current;
    expect(typeof dateTimeData?.years).toBe('number');
    expect(typeof dateTimeData?.months).toBe('number');
    expect(typeof dateTimeData?.days).toBe('number');
    expect(typeof dateTimeData?.hours).toBe('number');
    expect(typeof dateTimeData?.minutes).toBe('number');
    expect(typeof dateTimeData?.seconds).toBe('number');
  });

  it('should update time components every second but not date components', () => {
    const { result } = renderHook(() => useTimeTracking(startDateStr));

    const initialSeconds = result.current.dateTimeData?.seconds;
    const initialDays = result.current.dateTimeData?.days;
    const initialMonths = result.current.dateTimeData?.months;
    const initialYears = result.current.dateTimeData?.years;

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.dateTimeData?.seconds).not.toBe(initialSeconds);

    expect(result.current.dateTimeData?.days).toBe(initialDays);
    expect(result.current.dateTimeData?.months).toBe(initialMonths);
    expect(result.current.dateTimeData?.years).toBe(initialYears);
  });

  it('should update both date and time components at midnight', () => {
    const { result } = renderHook(() => useTimeTracking(startDateStr));

    const initialDays = result.current.dateTimeData?.days;

    // Calculate milliseconds until midnight
    const now = new Date(
      mockTodayYear,
      mockTodayMonth,
      mockTodayDay,
      mockTodayHour,
      mockTodayMinute,
      mockTodaySecond
    );
    const tomorrow = new Date(
      mockTodayYear,
      mockTodayMonth,
      mockTodayDay + 1,
      mockTodayHour,
      mockTodayMinute,
      mockTodaySecond
    );
    const msTillMidnight = tomorrow.getTime() - now.getTime();

    // Advance time to just past midnight
    act(() => {
      vi.advanceTimersByTime(msTillMidnight + 1000);
    });

    // Wait for React to process updates
    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(result.current.dateTimeData?.days).not.toBe(initialDays);

    // Time components should reflect early morning (close to 00:00:01)
    expect(result.current.dateTimeData?.hours).toBe(0);
    expect(result.current.dateTimeData?.minutes).toBe(0);
    expect(result.current.dateTimeData?.seconds).toBe(1);
  });

  it('should handle invalid start date', () => {
    renderHook(() => useTimeTracking('invalid-date'));

    expect(consoleSpy).toHaveBeenCalledWith(
      'Invalid start date provided to useTimeTracking:',
      'invalid-date'
    );
  });

  it('should set up interval and clean up on unmount', () => {
    const setIntervalSpy = vi.spyOn(global, 'setInterval');
    const clearIntervalSpy = vi.spyOn(global, 'clearInterval');

    const { unmount } = renderHook(() => useTimeTracking(startDateStr));

    expect(setIntervalSpy).toHaveBeenCalledWith(expect.any(Function), 1000);

    unmount();

    expect(clearIntervalSpy).toHaveBeenCalled();
  });

  it('should set up midnight update timeout and clean up on unmount', () => {
    const setTimeoutSpy = vi.spyOn(global, 'setTimeout');
    const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');

    const { unmount } = renderHook(() => useTimeTracking(startDateStr));

    expect(setTimeoutSpy).toHaveBeenCalled();

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it('should update all data when startDateStr changes', () => {
    const { result, rerender } = renderHook(
      ({ startDate }) => useTimeTracking(startDate),
      { initialProps: { startDate: startDateStr } }
    );

    const initialYears = result.current.dateTimeData?.years;
    const initialHours = result.current.dateTimeData?.hours;

    // Rerender with a different start date (1 year later)
    rerender({ startDate: '2023-08-30' });

    expect(result.current.dateTimeData?.years).not.toEqual(initialYears);
    expect(result.current.dateTimeData?.hours).toEqual(initialHours); // Hours should be the same (time of day)
  });

  it('should recursively set up midnight updates', () => {
    const setTimeoutSpy = vi.spyOn(global, 'setTimeout');
    renderHook(() => useTimeTracking(startDateStr));

    expect(setTimeoutSpy).toHaveBeenCalledTimes(1);

    // Calculate milliseconds until midnight
    const now = new Date(
      mockTodayYear,
      mockTodayMonth,
      mockTodayDay,
      mockTodayHour,
      mockTodayMinute,
      mockTodaySecond
    );
    const tomorrow = new Date(
      mockTodayYear,
      mockTodayMonth,
      mockTodayDay + 1,
      mockTodayHour,
      mockTodayMinute,
      mockTodaySecond
    );
    const msTillMidnight = tomorrow.getTime() - now.getTime();

    // Advance time to just past midnight
    act(() => {
      vi.advanceTimersByTime(msTillMidnight + 100);
    });

    expect(setTimeoutSpy).toHaveBeenCalledTimes(2);
  });
});
