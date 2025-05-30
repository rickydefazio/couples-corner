import {
  cn,
  getDaysUntilNextAnniversary,
  getTimeUntilNextMonth,
} from '@/lib/utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('Utils', () => {
  describe('cn (className utility)', () => {
    it('should merge class names correctly', () => {
      const result = cn('bg-red-500', 'text-white');
      expect(result).toBe('bg-red-500 text-white');
    });

    it('should handle conditional classes', () => {
      const result = cn(
        'base-class',
        true && 'conditional-class',
        false && 'hidden-class'
      );
      expect(result).toBe('base-class conditional-class');
    });

    it('should merge conflicting Tailwind classes correctly', () => {
      const result = cn('bg-red-500', 'bg-blue-500');
      expect(result).toBe('bg-blue-500');
    });

    it('should handle arrays and objects', () => {
      const result = cn(['class1', 'class2'], { class3: true, class4: false });
      expect(result).toBe('class1 class2 class3');
    });

    it('should handle empty and undefined inputs', () => {
      const result = cn('', undefined, null, 'valid-class');
      expect(result).toBe('valid-class');
    });
  });

  describe('getDaysUntilNextAnniversary', () => {
    beforeEach(() => {
      // Mock the current date to January 15, 2024
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2024-01-15'));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should calculate days until anniversary later this year', () => {
      // Anniversary on March 10th (should be ~54 days from Jan 15)
      const startDate = '2023-03-10T00:00:00.000Z';
      const result = getDaysUntilNextAnniversary(startDate);
      expect(result).toBe(55); // March 10, 2024 from January 15, 2024
    });

    it('should calculate days until anniversary next year when this year has passed', () => {
      // Anniversary on January 1st (already passed this year)
      const startDate = '2023-01-01T00:00:00.000Z';
      const result = getDaysUntilNextAnniversary(startDate);
      expect(result).toBe(351); // January 1, 2025 from January 15, 2024
    });

    it('should handle anniversary today', () => {
      // Anniversary today (January 15th)
      const startDate = '2023-01-15T00:00:00.000Z';
      const result = getDaysUntilNextAnniversary(startDate);
      expect(result).toBe(365); // Next year's anniversary
    });

    it('should handle leap year anniversary', () => {
      // Test with February 29th anniversary in a leap year
      vi.setSystemTime(new Date('2024-02-20')); // 2024 is a leap year
      const startDate = '2020-02-29T00:00:00.000Z'; // 2020 was also a leap year
      const result = getDaysUntilNextAnniversary(startDate);
      expect(result).toBe(9); // February 29, 2024 from February 20, 2024
    });

    it('should use current date when no startDate is provided', () => {
      const result = getDaysUntilNextAnniversary();
      expect(result).toBe(365); // Should be 365 days since anniversary is today
    });

    it('should handle different date formats', () => {
      const startDate = '2023-06-15'; // Different format
      const result = getDaysUntilNextAnniversary(startDate);
      expect(result).toBe(152); // June 15, 2024 from January 15, 2024
    });
  });

  describe('getDaysUntilNextMonth', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should calculate days until next month from middle of month', () => {
      vi.setSystemTime(new Date('2024-01-15')); // January 15th
      const result = getTimeUntilNextMonth();
      expect(result).toBe(17); // Days until February 1st
    });

    it('should calculate days until next month from beginning of month', () => {
      vi.setSystemTime(new Date('2024-01-01')); // January 1st
      const result = getTimeUntilNextMonth();
      expect(result).toBe(31); // Days until February 1st
    });

    it('should calculate days until next month from end of month', () => {
      vi.setSystemTime(new Date('2024-01-31')); // January 31st
      const result = getTimeUntilNextMonth();
      expect(result).toBe(1); // 1 day until February 1st
    });

    it('should handle end of year transition', () => {
      vi.setSystemTime(new Date('2024-12-15')); // December 15th
      const result = getTimeUntilNextMonth();
      expect(result).toBe(17); // Days until January 1st, 2025
    });

    it('should handle February in leap year', () => {
      vi.setSystemTime(new Date('2024-02-15')); // February 15th, 2024 (leap year)
      const result = getTimeUntilNextMonth();
      expect(result).toBe(15); // Days until March 1st (Feb has 29 days in 2024)
    });

    it('should handle February in non-leap year', () => {
      vi.setSystemTime(new Date('2023-02-15')); // February 15th, 2023 (non-leap year)
      const result = getTimeUntilNextMonth();
      expect(result).toBe(14); // Days until March 1st (Feb has 28 days in 2023)
    });

    it('should handle months with 30 days', () => {
      vi.setSystemTime(new Date('2024-04-15')); // April 15th
      const result = getTimeUntilNextMonth();
      expect(result).toBe(16); // Days until May 1st (April has 30 days)
    });
  });
});
