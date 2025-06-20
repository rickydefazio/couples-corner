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
  });

  it('should update time components after a minute has passed', () => {
    const { result } = renderHook(() => useTimeTracking(startDateStr));

    const initialData = result.current.dateTimeData;

    // Advance time by 60 seconds to ensure the next 'tick' is triggered
    act(() => {
      vi.advanceTimersByTime(60 * 1000); // ✅ Advance by a full minute
    });

    // Date components should not have changed (unless we crossed midnight)
    expect(result.current.dateTimeData?.days).toBe(initialData?.days);
    expect(result.current.dateTimeData?.months).toBe(initialData?.months);
    expect(result.current.dateTimeData?.years).toBe(initialData?.years);

    // Time components should have been updated
    expect(result.current.dateTimeData?.minutes).toBe(1);
    expect(result.current.dateTimeData?.hours).toBe(0);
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
  });

  it('should handle invalid start date', () => {
    renderHook(() => useTimeTracking('invalid-date'));

    expect(consoleSpy).toHaveBeenCalledWith(
      'Invalid start date provided:',
      'invalid-date'
    );
  });

  it('should set up timeout and clean up on unmount', () => {
    const setTimeoutSpy = vi.spyOn(global, 'setTimeout');
    const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');

    const { unmount } = renderHook(() => useTimeTracking(startDateStr));

    expect(setTimeoutSpy).toHaveBeenCalled();

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });

  it('should schedule timeout for next minute boundary', () => {
    const setTimeoutSpy = vi.spyOn(global, 'setTimeout');

    renderHook(() => useTimeTracking(startDateStr));

    // Should be called once for the initial tick setup
    expect(setTimeoutSpy).toHaveBeenCalledTimes(1);

    // Check that the timeout is scheduled for the correct time until next minute
    const call = setTimeoutSpy.mock.calls[0];
    expect(call[0]).toBeInstanceOf(Function); // First arg should be the tick function
    expect(typeof call[1]).toBe('number'); // Second arg should be the timeout duration
    expect(call[1]).toBeGreaterThan(0); // Should be a positive number
    expect(call[1]).toBeLessThanOrEqual(60000); // Should not exceed 1 minute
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

  it('should recursively set up minute-based timeouts', () => {
    const setTimeoutSpy = vi.spyOn(global, 'setTimeout');
    renderHook(() => useTimeTracking(startDateStr));

    expect(setTimeoutSpy).toHaveBeenCalledTimes(1);

    // Calculate milliseconds until next minute
    const now = new Date(
      mockTodayYear,
      mockTodayMonth,
      mockTodayDay,
      mockTodayHour,
      mockTodayMinute,
      mockTodaySecond
    );
    const msUntilNextMinute =
      60000 - (now.getSeconds() * 1000 + now.getMilliseconds());

    // Advance time to the next minute
    act(() => {
      vi.advanceTimersByTime(msUntilNextMinute + 100);
    });

    expect(setTimeoutSpy).toHaveBeenCalledTimes(2);
  });

  it('should set up and clean up visibility change listener', () => {
    const addEventListenerSpy = vi.spyOn(document, 'addEventListener');
    const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener');

    const { unmount } = renderHook(() => useTimeTracking(startDateStr));

    expect(addEventListenerSpy).toHaveBeenCalledWith(
      'visibilitychange',
      expect.any(Function)
    );

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'visibilitychange',
      expect.any(Function)
    );
  });

  it('should restart timer when page becomes visible', () => {
    const setTimeoutSpy = vi.spyOn(global, 'setTimeout');
    const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');

    // Mock document.visibilityState
    Object.defineProperty(document, 'visibilityState', {
      writable: true,
      value: 'visible',
    });

    const { result } = renderHook(() => useTimeTracking(startDateStr));

    // Clear the spy call counts from initial setup
    setTimeoutSpy.mockClear();
    clearTimeoutSpy.mockClear();

    // Simulate visibility change event
    act(() => {
      const visibilityChangeEvent = new Event('visibilitychange');
      document.dispatchEvent(visibilityChangeEvent);
    });

    // Should clear existing timeout and set up a new one
    expect(clearTimeoutSpy).toHaveBeenCalled();
    expect(setTimeoutSpy).toHaveBeenCalled();
  });
});
