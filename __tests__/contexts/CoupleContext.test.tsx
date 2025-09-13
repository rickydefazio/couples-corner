import {
  CoupleProvider,
  useCoupleContext,
  type CoupleContextData,
} from '@/contexts/CoupleContext';
import { ClientCoupleDataSchema, type CoupleData } from '@/lib/models/couple';
import { getDaysUntilAnniversary } from '@/utils';
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Mock dependencies
vi.mock('@/utils', () => ({
  getDaysUntilAnniversary: vi.fn(),
}));

vi.mock('@/lib/models/couple', () => ({
  ClientCoupleDataSchema: {
    parse: vi.fn(),
  },
}));

describe('CoupleContext', () => {
  const validCoupleData: CoupleData = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    relationshipStartDate: '2023-01-01',
    coupleName: 'John & Jane',
    totalMomentsCompleted: 5,
  };

  const mockDaysUntilAnniversary = 150;

  beforeEach(() => {
    vi.clearAllMocks();
    (ClientCoupleDataSchema.parse as any).mockReturnValue(validCoupleData);
    (getDaysUntilAnniversary as any).mockReturnValue(mockDaysUntilAnniversary);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('CoupleProvider', () => {
    it('should render children when provided with valid couple data', () => {
      render(
        <CoupleProvider couple={validCoupleData}>
          <div data-testid="child">Test Child</div>
        </CoupleProvider>
      );

      expect(screen.getByTestId('child')).toBeDefined();
      expect(screen.getByText('Test Child')).toBeDefined();
    });

    it('should validate couple data with schema', () => {
      render(
        <CoupleProvider couple={validCoupleData}>
          <div>Test</div>
        </CoupleProvider>
      );

      expect(ClientCoupleDataSchema.parse).toHaveBeenCalledWith(
        validCoupleData
      );
    });

    it('should calculate days until anniversary', () => {
      render(
        <CoupleProvider couple={validCoupleData}>
          <div>Test</div>
        </CoupleProvider>
      );

      expect(getDaysUntilAnniversary).toHaveBeenCalledWith(
        validCoupleData.relationshipStartDate
      );
    });

    it('should handle schema validation errors', () => {
      const invalidData = { ...validCoupleData, id: 'invalid-uuid' };
      (ClientCoupleDataSchema.parse as any).mockImplementation(() => {
        throw new Error('Validation failed');
      });

      expect(() => {
        render(
          <CoupleProvider couple={invalidData}>
            <div>Test</div>
          </CoupleProvider>
        );
      }).toThrow('Validation failed');
    });

    it('should handle different anniversary calculation results', () => {
      const testCases = [0, 1, 365, 100];

      testCases.forEach((days) => {
        (getDaysUntilAnniversary as any).mockReturnValue(days);

        render(
          <CoupleProvider couple={validCoupleData}>
            <TestConsumer expectedDays={days} />
          </CoupleProvider>
        );
      });
    });

    it('should provide context data with all required fields', () => {
      const TestComponent = () => {
        const context = useCoupleContext();
        return (
          <div>
            <span data-testid="id">{context.id}</span>
            <span data-testid="couple-name">{context.coupleName}</span>
            <span data-testid="start-date">
              {context.relationshipStartDate}
            </span>
            <span data-testid="total-moments">
              {context.totalMomentsCompleted}
            </span>
            <span data-testid="days-until-anniversary">
              {context.daysUntilAnniversary}
            </span>
          </div>
        );
      };

      render(
        <CoupleProvider couple={validCoupleData}>
          <TestComponent />
        </CoupleProvider>
      );

      expect(screen.getByTestId('id')).toBeDefined();
      expect(screen.getByTestId('couple-name')).toBeDefined();
      expect(screen.getByTestId('start-date')).toBeDefined();
      expect(screen.getByTestId('total-moments')).toBeDefined();
      expect(screen.getByTestId('days-until-anniversary')).toBeDefined();
    });
  });

  describe('useCoupleContext', () => {
    it('should return context data when used within provider', () => {
      const TestComponent = () => {
        const context = useCoupleContext();
        return (
          <div>
            <span data-testid="context-id">{context.id}</span>
            <span data-testid="context-name">{context.coupleName}</span>
            <span data-testid="context-days">
              {context.daysUntilAnniversary}
            </span>
          </div>
        );
      };

      render(
        <CoupleProvider couple={validCoupleData}>
          <TestComponent />
        </CoupleProvider>
      );

      expect(screen.getByTestId('context-id').textContent).toBe(
        validCoupleData.id
      );
      expect(screen.getByTestId('context-name').textContent).toBe(
        validCoupleData.coupleName
      );
      expect(screen.getByTestId('context-days').textContent).toBe(
        String(mockDaysUntilAnniversary)
      );
    });

    it('should throw error when used outside provider', () => {
      const TestComponent = () => {
        useCoupleContext(); // This should throw
        return <div>Should not render</div>;
      };

      // Use a custom error boundary to catch the error
      const ErrorBoundary = ({ children }: { children: React.ReactNode }) => {
        try {
          return <>{children}</>;
        } catch (error) {
          return <div data-testid="error">{(error as Error).message}</div>;
        }
      };

      expect(() => {
        render(
          <ErrorBoundary>
            <TestComponent />
          </ErrorBoundary>
        );
      }).toThrow('useCoupleContext must be used within a CoupleProvider');
    });

    it('should provide consistent context data across multiple consumers', () => {
      const Consumer1 = () => {
        const context = useCoupleContext();
        return <span data-testid="consumer1-name">{context.coupleName}</span>;
      };

      const Consumer2 = () => {
        const context = useCoupleContext();
        return <span data-testid="consumer2-name">{context.coupleName}</span>;
      };

      render(
        <CoupleProvider couple={validCoupleData}>
          <Consumer1 />
          <Consumer2 />
        </CoupleProvider>
      );

      expect(screen.getByTestId('consumer1-name').textContent).toBe(
        validCoupleData.coupleName
      );
      expect(screen.getByTestId('consumer2-name').textContent).toBe(
        validCoupleData.coupleName
      );
    });
  });

  describe('Context Data Integration', () => {
    it('should combine couple data with anniversary calculation', () => {
      const expectedContextData: CoupleContextData = {
        ...validCoupleData,
        daysUntilAnniversary: mockDaysUntilAnniversary,
      };

      const TestComponent = () => {
        const context = useCoupleContext();

        // Verify all fields are present and correct
        expect(context.id).toBe(expectedContextData.id);
        expect(context.relationshipStartDate).toBe(
          expectedContextData.relationshipStartDate
        );
        expect(context.coupleName).toBe(expectedContextData.coupleName);
        expect(context.totalMomentsCompleted).toBe(
          expectedContextData.totalMomentsCompleted
        );
        expect(context.daysUntilAnniversary).toBe(
          expectedContextData.daysUntilAnniversary
        );

        return <div data-testid="success">Context validated</div>;
      };

      render(
        <CoupleProvider couple={validCoupleData}>
          <TestComponent />
        </CoupleProvider>
      );

      expect(screen.getByTestId('success')).toBeDefined();
    });

    it('should handle edge cases in anniversary calculation', () => {
      const edgeCases = [
        { days: 0, description: 'anniversary today' },
        { days: 1, description: 'anniversary tomorrow' },
        { days: 365, description: 'anniversary in a year' },
        { days: -1, description: 'invalid negative days' },
      ];

      edgeCases.forEach(({ days, description }) => {
        (getDaysUntilAnniversary as any).mockReturnValue(days);

        const TestComponent = () => {
          const context = useCoupleContext();
          return (
            <span data-testid={`days-${description.replace(/ /g, '-')}`}>
              {context.daysUntilAnniversary}
            </span>
          );
        };

        render(
          <CoupleProvider couple={validCoupleData}>
            <TestComponent />
          </CoupleProvider>
        );

        expect(
          screen.getByTestId(`days-${description.replace(/ /g, '-')}`)
            .textContent
        ).toBe(String(days));
      });
    });

    it('should handle different couple data variations', () => {
      const variations: CoupleData[] = [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          relationshipStartDate: '2020-02-29', // Leap year
          coupleName: 'Alice & Bob',
          totalMomentsCompleted: 0,
        },
        {
          id: '987f6543-e21c-34b5-a678-426614174999',
          relationshipStartDate: '2023-12-31', // End of year
          coupleName: 'María & José',
          totalMomentsCompleted: 999,
        },
      ];

      variations.forEach((coupleData, index) => {
        (ClientCoupleDataSchema.parse as any).mockReturnValue(coupleData);

        const TestComponent = () => {
          const context = useCoupleContext();
          return (
            <div>
              <span data-testid={`variation-${index}-name`}>
                {context.coupleName}
              </span>
              <span data-testid={`variation-${index}-moments`}>
                {context.totalMomentsCompleted}
              </span>
            </div>
          );
        };

        render(
          <CoupleProvider couple={coupleData}>
            <TestComponent />
          </CoupleProvider>
        );

        expect(screen.getByTestId(`variation-${index}-name`).textContent).toBe(
          coupleData.coupleName
        );
        expect(
          screen.getByTestId(`variation-${index}-moments`).textContent
        ).toBe(String(coupleData.totalMomentsCompleted));
      });
    });
  });

  describe('Error Scenarios', () => {
    it('should handle schema parse errors gracefully', () => {
      (ClientCoupleDataSchema.parse as any).mockImplementation(() => {
        throw new Error('Invalid couple data format');
      });

      expect(() => {
        render(
          <CoupleProvider couple={validCoupleData}>
            <div>Test</div>
          </CoupleProvider>
        );
      }).toThrow('Invalid couple data format');
    });

    it('should handle anniversary calculation errors', () => {
      (getDaysUntilAnniversary as any).mockImplementation(() => {
        throw new Error('Date calculation failed');
      });

      expect(() => {
        render(
          <CoupleProvider couple={validCoupleData}>
            <div>Test</div>
          </CoupleProvider>
        );
      }).toThrow('Date calculation failed');
    });

    it('should maintain error boundaries around context usage', () => {
      const ProblematicConsumer = () => {
        const context = useCoupleContext();

        // Simulate an error in the consumer
        if (context.id === validCoupleData.id) {
          throw new Error('Consumer error');
        }

        return <div>This should not render</div>;
      };

      expect(() => {
        render(
          <CoupleProvider couple={validCoupleData}>
            <ProblematicConsumer />
          </CoupleProvider>
        );
      }).toThrow('Consumer error');
    });
  });
});

// Helper test component
const TestConsumer = ({ expectedDays }: { expectedDays: number }) => {
  const context = useCoupleContext();
  expect(context.daysUntilAnniversary).toBe(expectedDays);
  return (
    <div data-testid="test-consumer">Days: {context.daysUntilAnniversary}</div>
  );
};
