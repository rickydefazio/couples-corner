import { getCouple } from '@/app/_actions/getCouple';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const {
  auth,
  getUser,
  createServerSupabaseClient,
  DatabaseCoupleSchema,
  transformCoupleData,
} = vi.hoisted(() => ({
  auth: vi.fn(),
  getUser: vi.fn(async (id: string) => ({ id, publicMetadata: {} })),
  createServerSupabaseClient: vi.fn(),
  DatabaseCoupleSchema: { safeParse: vi.fn() },
  transformCoupleData: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('@clerk/nextjs/server', () => ({
  auth,
  clerkClient: async () => ({ users: { getUser } }),
}));
vi.mock('@/lib/supabase/server', () => ({ createServerSupabaseClient }));
vi.mock('@/lib/models/couple', () => ({
  DatabaseCoupleSchema,
  transformCoupleData,
}));

describe('getCouple', () => {
  const mockSupabaseClient = {
    from: vi.fn(),
  };

  const mockDatabaseCouple = {
    id: 'couple-123',
    relationship_start_date: '2023-01-01',
    couple_name: 'John & Jane',
    total_moments_completed: 5,
    clerk_id: 'user-123',
    created_at: '2023-01-01T00:00:00Z',
    updated_at: '2023-01-01T00:00:00Z',
  };

  const mockTransformedCouple = {
    id: 'couple-123',
    relationshipStartDate: '2023-01-01',
    coupleName: 'John & Jane',
    totalMomentsCompleted: 5,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    createServerSupabaseClient.mockResolvedValue(mockSupabaseClient);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Authentication Checks', () => {
    it('should return null when user is not authenticated', async () => {
      auth.mockResolvedValue({ userId: null });

      await expect(getCouple()).rejects.toThrow(
        'Authentication failed: No user ID found.'
      );
      expect(createServerSupabaseClient).not.toHaveBeenCalled();
    });

    it('should return null when onboarding is not complete', async () => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: {
          metadata: {
            onboardingComplete: false,
          },
        },
      });

      await expect(getCouple()).rejects.toThrow(
        'User has not completed onboarding.'
      );
      expect(createServerSupabaseClient).not.toHaveBeenCalled();
    });

    it('should return null when onboarding metadata is missing', async () => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: {
          metadata: {},
        },
      });

      await expect(getCouple()).rejects.toThrow(
        'User has not completed onboarding.'
      );
      expect(createServerSupabaseClient).not.toHaveBeenCalled();
    });

    it('should return null when sessionClaims is missing', async () => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: null,
      });

      await expect(getCouple()).rejects.toThrow(
        'User has not completed onboarding.'
      );
      expect(createServerSupabaseClient).not.toHaveBeenCalled();
    });

    it.each([true, false])(
      'loads the profile when onboarding is complete (session flag %s)',
      async (onboardingComplete) => {
        auth.mockResolvedValue({
          userId: 'user-123',
          sessionClaims: { metadata: { onboardingComplete } },
        });
        if (!onboardingComplete) {
          getUser.mockResolvedValueOnce({
            id: 'user-123',
            publicMetadata: { onboardingComplete: true },
          });
        }

        const mockSelect = vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({
              data: mockDatabaseCouple,
              error: null,
            }),
          }),
        });

        mockSupabaseClient.from.mockReturnValue({
          select: mockSelect,
        });

        DatabaseCoupleSchema.safeParse.mockReturnValue({
          success: true,
          data: mockDatabaseCouple,
        });

        transformCoupleData.mockReturnValue(mockTransformedCouple);

        const result = await getCouple();

        expect(createServerSupabaseClient).toHaveBeenCalled();
        expect(result).toEqual(mockTransformedCouple);
      }
    );
  });

  describe('Database Operations', () => {
    beforeEach(() => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: {
          metadata: {
            onboardingComplete: true,
          },
        },
      });
      // Clear mock returns for each test
      DatabaseCoupleSchema.safeParse.mockClear();
      transformCoupleData.mockClear();
    });

    it('should query couples table with correct parameters', async () => {
      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: mockDatabaseCouple,
            error: null,
          }),
        }),
      });

      const mockEq = vi.fn().mockReturnValue({
        single: vi.fn().mockResolvedValue({
          data: mockDatabaseCouple,
          error: null,
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      mockSelect.mockReturnValue({
        eq: mockEq,
      });

      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: true,
        data: mockDatabaseCouple,
      });

      transformCoupleData.mockReturnValue(mockTransformedCouple);

      await getCouple();

      expect(mockSupabaseClient.from).toHaveBeenCalledWith('couples');
      expect(mockSelect).toHaveBeenCalledWith('*');
      expect(mockEq).toHaveBeenCalledWith('clerk_id', 'user-123');
    });

    it('should throw when database query fails', async () => {
      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: null,
            error: { message: 'Database error' },
          }),
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
      expect(DatabaseCoupleSchema.safeParse).not.toHaveBeenCalled();
    });

    it('should throw when no couple is found', async () => {
      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: null,
            error: null,
          }),
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
      expect(DatabaseCoupleSchema.safeParse).not.toHaveBeenCalled();
    });
  });

  describe('Data Validation and Transformation', () => {
    beforeEach(() => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: {
          metadata: {
            onboardingComplete: true,
          },
        },
      });

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: mockDatabaseCouple,
            error: null,
          }),
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });
    });

    it('should validate database data before transformation', async () => {
      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: true,
        data: mockDatabaseCouple,
      });

      transformCoupleData.mockReturnValue(mockTransformedCouple);

      await getCouple();

      expect(DatabaseCoupleSchema.safeParse).toHaveBeenCalledWith(
        mockDatabaseCouple
      );
    });

    it('should throw when database validation fails', async () => {
      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: false,
        error: {
          issues: [{ message: 'Invalid data format' }],
        },
      });

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
      expect(transformCoupleData).not.toHaveBeenCalled();
    });

    it('should transform validated data to client format', async () => {
      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: true,
        data: mockDatabaseCouple,
      });

      transformCoupleData.mockReturnValue(mockTransformedCouple);

      const result = await getCouple();

      expect(transformCoupleData).toHaveBeenCalledWith(mockDatabaseCouple);
      expect(result).toEqual(mockTransformedCouple);
    });

    it('should throw on transformation edge cases', async () => {
      const invalidDatabaseData = {
        ...mockDatabaseCouple,
        relationship_start_date: null,
      };

      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: false,
        error: {
          issues: [{ message: 'relationship_start_date is required' }],
        },
      });

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: invalidDatabaseData,
            error: null,
          }),
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
      expect(transformCoupleData).not.toHaveBeenCalled();
    });
  });

  describe('Error Handling', () => {
    beforeEach(() => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: {
          metadata: {
            onboardingComplete: true,
          },
        },
      });
    });

    it('should handle auth service errors', async () => {
      auth.mockRejectedValue(new Error('Auth service error'));

      // The auth() call will throw since it's outside the try-catch block
      await expect(getCouple()).rejects.toThrow('Auth service error');
      expect(createServerSupabaseClient).not.toHaveBeenCalled();
    });

    it('should handle supabase client creation errors', async () => {
      createServerSupabaseClient.mockRejectedValue(
        new Error('Failed to create client')
      );

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
    });

    it('should handle database connection errors', async () => {
      mockSupabaseClient.from.mockImplementation(() => {
        throw new Error('Database connection failed');
      });

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
    });

    it('should handle transformation errors', async () => {
      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: mockDatabaseCouple,
            error: null,
          }),
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: true,
        data: mockDatabaseCouple,
      });

      transformCoupleData.mockImplementation(() => {
        throw new Error('Transformation failed');
      });

      await expect(getCouple()).rejects.toThrow(
        'An unexpected error occurred while fetching user data.'
      );
    });
  });

  describe('Integration Scenarios', () => {
    it('should handle complete happy path', async () => {
      auth.mockResolvedValue({
        userId: 'user-123',
        sessionClaims: {
          metadata: {
            onboardingComplete: true,
          },
        },
      });

      const mockSelect = vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({
            data: mockDatabaseCouple,
            error: null,
          }),
        }),
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: true,
        data: mockDatabaseCouple,
      });

      transformCoupleData.mockReturnValue(mockTransformedCouple);

      const result = await getCouple();

      // Verify the complete flow
      expect(auth).toHaveBeenCalled();
      expect(createServerSupabaseClient).toHaveBeenCalled();
      expect(mockSupabaseClient.from).toHaveBeenCalledWith('couples');
      expect(DatabaseCoupleSchema.safeParse).toHaveBeenCalledWith(
        mockDatabaseCouple
      );
      expect(transformCoupleData).toHaveBeenCalledWith(mockDatabaseCouple);
      expect(result).toEqual(mockTransformedCouple);
    });

    it('should handle edge case with different user ID formats', async () => {
      const specialUserId = 'user_2abc123def456';

      auth.mockResolvedValue({
        userId: specialUserId,
        sessionClaims: {
          metadata: {
            onboardingComplete: true,
          },
        },
      });

      const mockEq = vi.fn().mockReturnValue({
        single: vi.fn().mockResolvedValue({
          data: mockDatabaseCouple,
          error: null,
        }),
      });

      const mockSelect = vi.fn().mockReturnValue({
        eq: mockEq,
      });

      mockSupabaseClient.from.mockReturnValue({
        select: mockSelect,
      });

      DatabaseCoupleSchema.safeParse.mockReturnValue({
        success: true,
        data: mockDatabaseCouple,
      });

      transformCoupleData.mockReturnValue(mockTransformedCouple);

      await getCouple();

      expect(mockEq).toHaveBeenCalledWith('clerk_id', specialUserId);
    });
  });
});
