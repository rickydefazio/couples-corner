import {
  completeMoment,
  type CompleteMomentFormState,
} from '@/app/_actions/completeMoment';
import { getCouple } from '@/app/_actions/getCouple';
import { type CoupleContextData } from '@/contexts/CoupleContext';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Mock external dependencies
vi.mock('@/app/_actions/getCouple', () => ({
  getCouple: vi.fn(),
}));

vi.mock('@/lib/supabase/server', () => ({
  createServerSupabaseClient: vi.fn(),
}));

vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  redirect: vi.fn(),
}));

describe('completeMoment', () => {
  const mockCoupleContext: CoupleContextData = {
    id: 'couple-123',
    relationshipStartDate: '2023-01-01',
    hasCoreCollection: true,
    coupleName: 'John & Jane',
    totalMomentsCompleted: 5,
    daysUntilAnniversary: 10,
  };

  const mockSupabaseClient = {
    from: vi.fn(),
  };

  const mockFormData = new FormData();
  const mockPrevState: CompleteMomentFormState = {
    success: false,
    message: '',
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (createServerSupabaseClient as any).mockResolvedValue(mockSupabaseClient);
    vi.mocked(getCouple).mockResolvedValue(mockCoupleContext);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Authentication', () => {
    it('should return error when no couple is found', async () => {
      vi.mocked(getCouple).mockResolvedValue(null);

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        mockFormData
      );

      expect(result).toEqual({
        success: false,
        message: 'No couple found',
      });
    });

    it('should proceed when couple is found', async () => {
      vi.mocked(getCouple).mockResolvedValue(mockCoupleContext);
      mockFormData.set('rating', '5');
      mockFormData.set('feedback', 'Great moment!');

      // Mock successful database operations
      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ error: null }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      await completeMoment('moment-123', mockPrevState, mockFormData);

      expect(redirect).toHaveBeenCalledWith('/dashboard');
    });
  });

  describe('Form Validation', () => {
    beforeEach(() => {
      vi.mocked(getCouple).mockResolvedValue(mockCoupleContext);
    });

    it('should validate rating is required', async () => {
      const formData = new FormData();
      formData.set('rating', '');

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain(
        'Please provide a rating between 1 and 5'
      );
    });

    it('should validate rating minimum value', async () => {
      const formData = new FormData();
      formData.set('rating', '0');

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain(
        'Please provide a rating between 1 and 5'
      );
    });

    it('should validate rating maximum value', async () => {
      const formData = new FormData();
      formData.set('rating', '6');

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain('Rating must be between 1 and 5');
    });

    it('should accept valid rating without feedback', async () => {
      const formData = new FormData();
      formData.set('rating', '4');

      // Mock successful database operations
      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ error: null }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      await completeMoment('moment-123', mockPrevState, formData);

      expect(redirect).toHaveBeenCalledWith('/dashboard');
    });

    it('should return validation error with form data', async () => {
      const formData = new FormData();
      formData.set('rating', '10');
      formData.set('feedback', 'Test feedback');

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result.success).toBe(false);
      expect(result.formData).toEqual({
        rating: 10,
        feedback: 'Test feedback',
      });
    });
  });

  describe('Database Operations', () => {
    beforeEach(() => {
      vi.mocked(getCouple).mockResolvedValue(mockCoupleContext);
    });

    it('should handle new moment completion (no existing history)', async () => {
      const formData = new FormData();
      formData.set('rating', '5');
      formData.set('feedback', 'Amazing!');

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ error: null }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      await completeMoment('moment-123', mockPrevState, formData);

      expect(mockUpsert).toHaveBeenCalledWith(
        {
          couple_id: 'couple-123',
          moment_id: 'moment-123',
          rating: 5,
          feedback: 'Amazing!',
          times_completed: 1,
        },
        {
          onConflict: 'couple_id, moment_id',
        }
      );
    });

    it('should handle repeat moment completion (existing history)', async () => {
      const formData = new FormData();
      formData.set('rating', '4');
      formData.set('feedback', 'Still great!');

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: { times_completed: 2 },
            }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ error: null }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      await completeMoment('moment-123', mockPrevState, formData);

      expect(mockUpsert).toHaveBeenCalledWith(
        {
          couple_id: 'couple-123',
          moment_id: 'moment-123',
          rating: 4,
          feedback: 'Still great!',
          times_completed: 3,
        },
        {
          onConflict: 'couple_id, moment_id',
        }
      );
    });

    it('should update couple total moments completed', async () => {
      const formData = new FormData();
      formData.set('rating', '5');

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ error: null }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      await completeMoment('moment-123', mockPrevState, formData);

      expect(mockUpdate).toHaveBeenCalledWith({
        total_moments_completed: 6, // 5 + 1
      });
    });
  });

  describe('Error Handling', () => {
    beforeEach(() => {
      vi.mocked(getCouple).mockResolvedValue(mockCoupleContext);
    });

    it('should handle moment history database error', async () => {
      const formData = new FormData();
      formData.set('rating', '5');

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: null,
            error: { message: 'Database error' },
          }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
      });

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result).toEqual({
        success: false,
        message: 'Error saving moment history.',
      });
    });

    it('should handle couple update database error', async () => {
      const formData = new FormData();
      formData.set('rating', '5');

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            error: { message: 'Database error' },
          }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result).toEqual({
        success: false,
        message: 'Error updating couple total moments completed.',
      });
    });

    it('should handle unexpected errors', async () => {
      vi.mocked(getCouple).mockRejectedValue(new Error('Unexpected error'));

      const formData = new FormData();
      formData.set('rating', '5');

      const result = await completeMoment(
        'moment-123',
        mockPrevState,
        formData
      );

      expect(result).toEqual({
        success: false,
        message: 'An unexpected error occurred.',
      });
    });
  });

  describe('Side Effects', () => {
    beforeEach(() => {
      vi.mocked(getCouple).mockResolvedValue(mockCoupleContext);
    });

    it('should revalidate dashboard path and redirect on success', async () => {
      const formData = new FormData();
      formData.set('rating', '5');

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null }),
          }),
        }),
      });

      const mockUpsert = vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: { id: 'history-123' },
            error: null,
          }),
        }),
      });

      const mockUpdate = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ error: null }),
        }),
      });

      mockSupabaseClient.from.mockImplementation((table: string) => {
        if (table === 'moment_history') {
          return { select: mockSelect, upsert: mockUpsert };
        }
        if (table === 'couples') {
          return { update: mockUpdate };
        }
      });

      await completeMoment('moment-123', mockPrevState, formData);

      expect(revalidatePath).toHaveBeenCalledWith('/dashboard');
      expect(redirect).toHaveBeenCalledWith('/dashboard');
    });
  });
});
