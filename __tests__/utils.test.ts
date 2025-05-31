import {
  cn,
  daysUntilNextFeaturedMoment,
  getDateInNY,
  getDaysUntilNextAnniversary,
  parseLocalDate,
} from '@/lib/utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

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

describe('parseLocalDate', () => {
  it('should parse a date string correctly', () => {
    const result = parseLocalDate('2024-12-25');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(11); // December is month 11 (0-indexed)
    expect(result.getDate()).toBe(25);
  });

  it('should handle single-digit months and days', () => {
    const result = parseLocalDate('2024-01-05');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(0); // January is month 0
    expect(result.getDate()).toBe(5);
  });

  it('should handle leap year dates', () => {
    const result = parseLocalDate('2024-02-29');
    expect(result.getFullYear()).toBe(2024);
    expect(result.getMonth()).toBe(1); // February is month 1
    expect(result.getDate()).toBe(29);
  });
});

describe('getDateInNY', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return a TZDate object in America/New_York timezone', () => {
    const testDate = new Date('2025-01-15T12:00:00.000Z');
    const result = getDateInNY(testDate);

    expect(result).toBeDefined();
    expect(result.timeZone).toBe('America/New_York');
    expect(result.getTime()).toBe(testDate.getTime());
  });

  it('should use current date when no parameter is provided', () => {
    const mockDate = new Date('2025-01-15T12:00:00.000Z');
    vi.setSystemTime(mockDate);

    const result = getDateInNY();

    expect(result.timeZone).toBe('America/New_York');
    expect(result.getTime()).toBe(mockDate.getTime());
  });

  it('should handle different dates correctly', () => {
    const testDate = new Date('2024-07-04T18:30:00.000Z');
    const result = getDateInNY(testDate);

    expect(result.timeZone).toBe('America/New_York');
    expect(result.getTime()).toBe(testDate.getTime());
  });

  it('should handle edge cases like midnight UTC', () => {
    const midnightUTC = new Date('2025-01-01T00:00:00.000Z');
    const result = getDateInNY(midnightUTC);

    expect(result.timeZone).toBe('America/New_York');
    expect(result.getTime()).toBe(midnightUTC.getTime());
  });

  it('should handle daylight saving time transitions', () => {
    // Test during standard time (EST)
    const winterDate = new Date('2025-01-15T12:00:00.000Z');
    const winterResult = getDateInNY(winterDate);

    expect(winterResult.timeZone).toBe('America/New_York');
    expect(winterResult.getTime()).toBe(winterDate.getTime());

    // Test during daylight saving time (EDT)
    const summerDate = new Date('2025-07-15T12:00:00.000Z');
    const summerResult = getDateInNY(summerDate);

    expect(summerResult.timeZone).toBe('America/New_York');
    expect(summerResult.getTime()).toBe(summerDate.getTime());
  });

  it('should maintain original timestamp while changing timezone context', () => {
    const originalDate = new Date('2025-06-15T14:30:45.123Z');
    const result = getDateInNY(originalDate);

    // The underlying timestamp should be identical
    expect(result.getTime()).toBe(originalDate.getTime());
    expect(result.timeZone).toBe('America/New_York');
  });
});

describe('getDaysUntilNextAnniversary', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return 0 when no start date is provided', () => {
    const result = getDaysUntilNextAnniversary();
    expect(result).toBe(0);
  });

  it('should return 0 when no start date is provided (empty string)', () => {
    const result = getDaysUntilNextAnniversary('');
    expect(result).toBe(0);
  });

  it('should calculate days until anniversary when anniversary is later this year', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-01-01')));
    const result = getDaysUntilNextAnniversary('2024-06-15');
    expect(result).toBe(165);
  });

  it('should calculate days until next year anniversary when anniversary has passed', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-07-01')));
    const result = getDaysUntilNextAnniversary('2024-06-15');
    expect(result).toBe(349);
  });

  it('should return 0 when today is the anniversary', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-06-15')));
    const result = getDaysUntilNextAnniversary('2024-06-15');
    expect(result).toBe(0);
  });

  it('should handle leap year anniversaries in non-leap years (Feb 29 → March 1)', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-01-01')));
    const result = getDaysUntilNextAnniversary('2024-02-29');
    expect(result).toBe(59); // Should celebrate on March 1 in non-leap years
  });

  it('should handle leap year anniversaries in leap years', () => {
    vi.setSystemTime(new Date(parseLocalDate('2028-01-01')));
    const result = getDaysUntilNextAnniversary('2024-02-29');
    expect(result).toBe(59);
  });

  it('should handle anniversary at the beginning of the year', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-06-01')));
    const result = getDaysUntilNextAnniversary('2024-01-15');
    expect(result).toBe(228);
  });

  it('should handle anniversary at the end of the year', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-01-01')));
    const result = getDaysUntilNextAnniversary('2024-12-31');
    expect(result).toBe(364);
  });
});

describe('daysUntilNextFeaturedMoment', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should calculate days until next month from the beginning of the month', () => {
    vi.setSystemTime(new Date('2025-01-01T05:00:00.000Z'));
    const result = daysUntilNextFeaturedMoment();
    expect(result).toBe(31);
  });

  it('should calculate days until next month from the middle of the month', () => {
    vi.setSystemTime(new Date('2025-01-15T05:00:00.000Z'));
    const result = daysUntilNextFeaturedMoment();
    expect(result).toBe(17);
  });

  it('should calculate days until next month from the end of the month', () => {
    vi.setSystemTime(new Date('2025-01-31T05:00:00.000Z'));
    const result = daysUntilNextFeaturedMoment();
    expect(result).toBe(1);
  });

  it('should handle February to March transition', () => {
    vi.setSystemTime(new Date('2025-02-01T05:00:00.000Z'));
    const result = daysUntilNextFeaturedMoment();
    expect(result).toBe(28);
  });

  it('should handle February in a leap year', () => {
    vi.setSystemTime(new Date('2024-02-01T05:00:00.000Z'));
    const result = daysUntilNextFeaturedMoment();
    expect(result).toBe(29);
  });

  it('should handle December to January transition', () => {
    vi.setSystemTime(new Date('2025-12-01T05:00:00.000Z'));
    const result = daysUntilNextFeaturedMoment();
    expect(result).toBe(31);
  });
});
