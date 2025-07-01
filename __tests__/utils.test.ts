import { cn } from '@/lib/utils';

import { type MomentType } from '@/lib/data/types';
import {
  daysUntilNextFeaturedMoment,
  getDateInNY,
  getDaysUntilAnniversary,
  parseLocalDate,
} from '@/utils';
import { generateTags } from '@/utils/generateTags';
import { getCurrentFeaturedMoment } from '@/utils/getCurrentFeaturedMoment';
import { getLabelIcon } from '@/utils/getLabelIcon';
import { getTagColors } from '@/utils/getTagColors';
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

describe('getDaysUntilAnniversary', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should calculate days until anniversary when anniversary is later this year', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-01-01')));
    const result = getDaysUntilAnniversary('2024-06-15');
    expect(result).toBe(165);
  });

  it('should calculate days until next year anniversary when anniversary has passed', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-07-01')));
    const result = getDaysUntilAnniversary('2024-06-15');
    expect(result).toBe(349);
  });

  it('should return 0 when today is the anniversary', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-06-15')));
    const result = getDaysUntilAnniversary('2024-06-15');
    expect(result).toBe(0);
  });

  it('should handle leap year anniversaries in non-leap years (Feb 29 → March 1)', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-01-01')));
    const result = getDaysUntilAnniversary('2024-02-29');
    expect(result).toBe(59); // Should celebrate on March 1 in non-leap years
  });

  it('should handle leap year anniversaries in leap years', () => {
    vi.setSystemTime(new Date(parseLocalDate('2028-01-01')));
    const result = getDaysUntilAnniversary('2024-02-29');
    expect(result).toBe(59);
  });

  it('should handle anniversary at the beginning of the year', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-06-01')));
    const result = getDaysUntilAnniversary('2024-01-15');
    expect(result).toBe(228);
  });

  it('should handle anniversary at the end of the year', () => {
    vi.setSystemTime(new Date(parseLocalDate('2025-01-01')));
    const result = getDaysUntilAnniversary('2024-12-31');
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

describe('getCurrentFeaturedMoment', () => {
  const createMockMoment = (
    id: string,
    isFeatured: boolean = false
  ): MomentType => ({
    id: id as any,
    slug: `moment-${id}`,
    title: `Test Moment ${id}`,
    budget: 'Low',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Flexible',
    type: 'test',
    description: 'Test description',
    image: 'test.jpg',
    instructions: ['Step 1'],
    discussionPrompts: ['Prompt 1'],
    isFeatured,
  });

  it('should return null for empty array', () => {
    const result = getCurrentFeaturedMoment([]);
    expect(result).toBeNull();
  });

  it('should return null when no moments are featured', () => {
    const moments = [
      createMockMoment('1', false),
      createMockMoment('2', false),
      createMockMoment('3', false),
    ];
    const result = getCurrentFeaturedMoment(moments);
    expect(result).toBeNull();
  });

  it('should return the featured moment when only one is featured', () => {
    const featuredMoment = createMockMoment('2', true);
    const moments = [
      createMockMoment('1', false),
      featuredMoment,
      createMockMoment('3', false),
    ];
    const result = getCurrentFeaturedMoment(moments);
    expect(result).toBe(featuredMoment);
    expect(result?.id).toBe('2');
  });

  it('should handle array with only one moment that is featured', () => {
    const featuredMoment = createMockMoment('1', true);
    const result = getCurrentFeaturedMoment([featuredMoment]);
    expect(result).toBe(featuredMoment);
  });

  it('should handle array with only one moment that is not featured', () => {
    const nonFeaturedMoment = createMockMoment('1', false);
    const result = getCurrentFeaturedMoment([nonFeaturedMoment]);
    expect(result).toBeNull();
  });
});

describe('getTagColors', () => {
  describe('Budget tags', () => {
    it('should return green colors for Free budget', () => {
      const result = getTagColors('Free');
      expect(result).toBe('bg-green-100 text-green-700');
    });

    it('should return green colors for Low budget', () => {
      const result = getTagColors('Low');
      expect(result).toBe('bg-green-100 text-green-700');
    });

    it('should return green colors for Medium budget', () => {
      const result = getTagColors('Medium');
      expect(result).toBe('bg-green-100 text-green-700');
    });

    it('should return green colors for High budget', () => {
      const result = getTagColors('High');
      expect(result).toBe('bg-green-100 text-green-700');
    });
  });

  describe('Duration tags', () => {
    it('should return blue colors for 1-2 Hours duration', () => {
      const result = getTagColors('1-2 Hours');
      expect(result).toBe('bg-blue-100 text-blue-700');
    });

    it('should return blue colors for 2-3 Hours duration', () => {
      const result = getTagColors('2-3 Hours');
      expect(result).toBe('bg-blue-100 text-blue-700');
    });

    it('should return blue colors for 3-4 Hours duration', () => {
      const result = getTagColors('3-4 Hours');
      expect(result).toBe('bg-blue-100 text-blue-700');
    });

    it('should return blue colors for Half Day duration', () => {
      const result = getTagColors('Half Day');
      expect(result).toBe('bg-blue-100 text-blue-700');
    });

    it('should return blue colors for Full Day duration', () => {
      const result = getTagColors('Full Day');
      expect(result).toBe('bg-blue-100 text-blue-700');
    });
  });

  describe('Location tags', () => {
    it('should return purple colors for Indoor location', () => {
      const result = getTagColors('Indoor');
      expect(result).toBe('bg-purple-100 text-purple-700');
    });

    it('should return purple colors for Outdoor location', () => {
      const result = getTagColors('Outdoor');
      expect(result).toBe('bg-purple-100 text-purple-700');
    });
  });

  describe('Time tags', () => {
    it('should return orange colors for Daytime', () => {
      const result = getTagColors('Daytime');
      expect(result).toBe('bg-orange-100 text-orange-700');
    });

    it('should return orange colors for Nighttime', () => {
      const result = getTagColors('Nighttime');
      expect(result).toBe('bg-orange-100 text-orange-700');
    });

    it('should return orange colors for Flexible', () => {
      const result = getTagColors('Flexible');
      expect(result).toBe('bg-orange-100 text-orange-700');
    });
  });

  describe('Default/Unknown tags', () => {
    it('should return gradient purple for unknown tags', () => {
      const expectedColors =
        'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';

      const result = getTagColors('UnknownTag');
      expect(result).toBe(expectedColors);
    });

    it('should return gradient purple for type tags', () => {
      const expectedColors =
        'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';

      const result = getTagColors('Adventure');
      expect(result).toBe(expectedColors);
    });
  });

  describe('Edge cases', () => {
    it('should handle empty string', () => {
      const expectedColors =
        'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';

      const result = getTagColors('');
      expect(result).toBe(expectedColors);
    });

    it('should be case sensitive (lowercase should use default)', () => {
      const expectedColors =
        'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';

      const result = getTagColors('free'); // lowercase 'free' instead of 'Free'
      expect(result).toBe(expectedColors);
    });

    it('should handle whitespace variations', () => {
      const expectedColors =
        'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';

      const result = getTagColors(' Free '); // spaces around 'Free'
      expect(result).toBe(expectedColors);
    });
  });
});

describe('getLabelIcon', () => {
  describe('Budget tags', () => {
    it('should return CircleDollarSign for Free budget', () => {
      const result = getLabelIcon('Free');
      expect(result).toBe('CircleDollarSign');
    });

    it('should return CircleDollarSign for Low budget', () => {
      const result = getLabelIcon('Low');
      expect(result).toBe('CircleDollarSign');
    });

    it('should return CircleDollarSign for Medium budget', () => {
      const result = getLabelIcon('Medium');
      expect(result).toBe('CircleDollarSign');
    });

    it('should return CircleDollarSign for High budget', () => {
      const result = getLabelIcon('High');
      expect(result).toBe('CircleDollarSign');
    });
  });

  describe('Duration tags', () => {
    it('should return Clock for 1-2 Hours duration', () => {
      const result = getLabelIcon('1-2 Hours');
      expect(result).toBe('Clock');
    });

    it('should return Clock for 2-3 Hours duration', () => {
      const result = getLabelIcon('2-3 Hours');
      expect(result).toBe('Clock');
    });

    it('should return Clock for 3-4 Hours duration', () => {
      const result = getLabelIcon('3-4 Hours');
      expect(result).toBe('Clock');
    });

    it('should return Clock for Half Day duration', () => {
      const result = getLabelIcon('Half Day');
      expect(result).toBe('Clock');
    });

    it('should return Clock for Full Day duration', () => {
      const result = getLabelIcon('Full Day');
      expect(result).toBe('Clock');
    });
  });

  describe('Location tags', () => {
    it('should return Home for Indoor location', () => {
      const result = getLabelIcon('Indoor');
      expect(result).toBe('Home');
    });

    it('should return MapPin for Outdoor location', () => {
      const result = getLabelIcon('Outdoor');
      expect(result).toBe('MapPin');
    });
  });

  describe('Time tags', () => {
    it('should return Sun for Daytime', () => {
      const result = getLabelIcon('Daytime');
      expect(result).toBe('Sun');
    });

    it('should return Moon for Nighttime', () => {
      const result = getLabelIcon('Nighttime');
      expect(result).toBe('Moon');
    });

    it('should return ArrowUpDown for Flexible', () => {
      const result = getLabelIcon('Flexible');
      expect(result).toBe('ArrowUpDown');
    });
  });

  describe('Type tags', () => {
    it('should return Leaf for Nature type', () => {
      const result = getLabelIcon('Nature');
      expect(result).toBe('Leaf');
    });

    it('should return UtensilsCrossed for Cooking type', () => {
      const result = getLabelIcon('Cooking');
      expect(result).toBe('UtensilsCrossed');
    });

    it('should return Palette for Recreation type', () => {
      const result = getLabelIcon('Recreation');
      expect(result).toBe('Palette');
    });

    it('should return Car for Adventure type', () => {
      const result = getLabelIcon('Adventure');
      expect(result).toBe('Car');
    });

    it('should return HeartPulse for Wellness type', () => {
      const result = getLabelIcon('Wellness');
      expect(result).toBe('HeartPulse');
    });

    it('should return HelpingHand for Community type', () => {
      const result = getLabelIcon('Community');
      expect(result).toBe('HelpingHand');
    });

    it('should return Film for Entertainment type', () => {
      const result = getLabelIcon('Entertainment');
      expect(result).toBe('Film');
    });

    it('should return BookOpen for Learning type', () => {
      const result = getLabelIcon('Learning');
      expect(result).toBe('BookOpen');
    });

    it('should return Hammer for Projects type', () => {
      const result = getLabelIcon('Projects');
      expect(result).toBe('Hammer');
    });

    it('should return Gamepad2 for Games type', () => {
      const result = getLabelIcon('Games');
      expect(result).toBe('Gamepad2');
    });

    it('should return Heart for Intimacy type', () => {
      const result = getLabelIcon('Intimacy');
      expect(result).toBe('Heart');
    });

    it('should return Book for Reading type', () => {
      const result = getLabelIcon('Reading');
      expect(result).toBe('Book');
    });

    it('should return Trophy for Sports type', () => {
      const result = getLabelIcon('Sports');
      expect(result).toBe('Trophy');
    });

    it('should return Wine for Drinks type', () => {
      const result = getLabelIcon('Drinks');
      expect(result).toBe('Wine');
    });
  });

  describe('Default/Unknown tags', () => {
    it('should return Heart for unknown tags', () => {
      const result = getLabelIcon('UnknownType');
      expect(result).toBe('Heart');
    });

    it('should return Heart for empty string', () => {
      const result = getLabelIcon('');
      expect(result).toBe('Heart');
    });

    it('should be case sensitive (lowercase should use default)', () => {
      const result = getLabelIcon('nature'); // lowercase 'nature' instead of 'Nature'
      expect(result).toBe('Heart');
    });

    it('should handle whitespace variations', () => {
      const result = getLabelIcon(' Nature '); // spaces around 'Nature'
      expect(result).toBe('Heart');
    });
  });
});

describe('generateTags', () => {
  const createMockMoment = (
    overrides: Partial<MomentType> = {}
  ): MomentType => ({
    id: 'test-moment' as any,
    slug: 'test-moment',
    title: 'Test Moment',
    budget: 'Low',
    duration: '1-2 Hours',
    location: 'Indoor',
    timeOfDay: 'Daytime',
    type: 'Nature',
    description: 'Test description',
    image: 'test.jpg',
    instructions: ['Step 1'],
    discussionPrompts: ['Prompt 1'],
    isFeatured: false,
    ...overrides,
  });

  it('should generate tags for all moment properties', () => {
    const moment = createMockMoment();
    const result = generateTags(moment);

    expect(result).toHaveLength(5);
    expect(result[0]).toEqual({ iconName: 'CircleDollarSign', label: 'Low' });
    expect(result[1]).toEqual({ iconName: 'Clock', label: '1-2 Hours' });
    expect(result[2]).toEqual({ iconName: 'Home', label: 'Indoor' });
    expect(result[3]).toEqual({ iconName: 'Sun', label: 'Daytime' });
    expect(result[4]).toEqual({ iconName: 'Leaf', label: 'Nature' });
  });

  it('should handle different budget values', () => {
    const moment = createMockMoment({ budget: 'High' });
    const result = generateTags(moment);

    expect(result[0]).toEqual({ iconName: 'CircleDollarSign', label: 'High' });
  });

  it('should handle different duration values', () => {
    const moment = createMockMoment({ duration: 'Full Day' });
    const result = generateTags(moment);

    expect(result[1]).toEqual({ iconName: 'Clock', label: 'Full Day' });
  });

  it('should handle different location values', () => {
    const moment = createMockMoment({ location: 'Outdoor' });
    const result = generateTags(moment);

    expect(result[2]).toEqual({ iconName: 'MapPin', label: 'Outdoor' });
  });

  it('should handle different time of day values', () => {
    const moment = createMockMoment({ timeOfDay: 'Nighttime' });
    const result = generateTags(moment);

    expect(result[3]).toEqual({ iconName: 'Moon', label: 'Nighttime' });
  });

  it('should handle different type values', () => {
    const moment = createMockMoment({ type: 'Adventure' });
    const result = generateTags(moment);

    expect(result[4]).toEqual({ iconName: 'Car', label: 'Adventure' });
  });

  it('should handle unknown type values with default icon', () => {
    const moment = createMockMoment({ type: 'UnknownType' });
    const result = generateTags(moment);

    expect(result[4]).toEqual({ iconName: 'Heart', label: 'UnknownType' });
  });

  it('should maintain correct order of tags', () => {
    const moment = createMockMoment({
      budget: 'Free',
      duration: '2-3 Hours',
      location: 'Outdoor',
      timeOfDay: 'Flexible',
      type: 'Cooking',
    });
    const result = generateTags(moment);

    expect(result[0].label).toBe('Free');
    expect(result[1].label).toBe('2-3 Hours');
    expect(result[2].label).toBe('Outdoor');
    expect(result[3].label).toBe('Flexible');
    expect(result[4].label).toBe('Cooking');
  });

  it('should generate correct icons for all properties', () => {
    const moment = createMockMoment({
      budget: 'Medium',
      duration: 'Half Day',
      location: 'Indoor',
      timeOfDay: 'Daytime',
      type: 'Entertainment',
    });
    const result = generateTags(moment);

    expect(result[0].iconName).toBe('CircleDollarSign');
    expect(result[1].iconName).toBe('Clock');
    expect(result[2].iconName).toBe('Home');
    expect(result[3].iconName).toBe('Sun');
    expect(result[4].iconName).toBe('Film');
  });
});
