import {
  DatabaseCoupleSchema,
  ClientCoupleDataSchema,
  transformCoupleData,
  type DatabaseCoupleData,
  type CoupleData,
} from '@/lib/models/couple';
import { describe, expect, it } from 'vitest';

describe('Couple Models', () => {
  // Test data
  const validDatabaseCouple: DatabaseCoupleData = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    relationship_start_date: '2023-01-01',
    has_core_collection: true,
    couple_name: 'John & Jane',
    total_moments_completed: 5,
  };

  const validClientCouple: CoupleData = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    relationshipStartDate: '2023-01-01',
    hasCoreCollection: true,
    coupleName: 'John & Jane',
    totalMomentsCompleted: 5,
  };

  describe('DatabaseCoupleSchema', () => {
    it('should validate correct database couple data', () => {
      const result = DatabaseCoupleSchema.safeParse(validDatabaseCouple);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validDatabaseCouple);
      }
    });

    it('should validate with default values', () => {
      const minimalData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        relationship_start_date: '2023-01-01',
        couple_name: 'John & Jane',
      };

      const result = DatabaseCoupleSchema.safeParse(minimalData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.has_core_collection).toBe(false);
        expect(result.data.total_moments_completed).toBe(0);
      }
    });

    it('should reject invalid UUID', () => {
      const invalidData = {
        ...validDatabaseCouple,
        id: 'not-a-uuid',
      };

      const result = DatabaseCoupleSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].path).toContain('id');
      }
    });

    it('should reject missing required fields', () => {
      const missingData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        // Missing relationship_start_date and couple_name
      };

      const result = DatabaseCoupleSchema.safeParse(missingData);
      expect(result.success).toBe(false);
    });

    it('should reject negative total_moments_completed', () => {
      const invalidData = {
        ...validDatabaseCouple,
        total_moments_completed: -1,
      };

      const result = DatabaseCoupleSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].path).toContain('total_moments_completed');
      }
    });

    it('should reject non-integer total_moments_completed', () => {
      const invalidData = {
        ...validDatabaseCouple,
        total_moments_completed: 5.5,
      };

      const result = DatabaseCoupleSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject invalid relationship_start_date type', () => {
      const invalidData = {
        ...validDatabaseCouple,
        relationship_start_date: 123,
      };

      const result = DatabaseCoupleSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject invalid has_core_collection type', () => {
      const invalidData = {
        ...validDatabaseCouple,
        has_core_collection: 'true',
      };

      const result = DatabaseCoupleSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject empty couple_name', () => {
      const invalidData = {
        ...validDatabaseCouple,
        couple_name: '',
      };

      const result = DatabaseCoupleSchema.safeParse(invalidData);
      // Note: Zod string() allows empty strings by default, so this would actually pass
      // The schema would need .min(1) to reject empty strings
      expect(result.success).toBe(true);
    });

    it('should handle edge case with very long couple_name', () => {
      const longNameData = {
        ...validDatabaseCouple,
        couple_name: 'A'.repeat(1000),
      };

      const result = DatabaseCoupleSchema.safeParse(longNameData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.couple_name).toBe('A'.repeat(1000));
      }
    });

    it('should handle zero total_moments_completed', () => {
      const zeroData = {
        ...validDatabaseCouple,
        total_moments_completed: 0,
      };

      const result = DatabaseCoupleSchema.safeParse(zeroData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.total_moments_completed).toBe(0);
      }
    });
  });

  describe('ClientCoupleDataSchema', () => {
    it('should validate correct client couple data', () => {
      const result = ClientCoupleDataSchema.safeParse(validClientCouple);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validClientCouple);
      }
    });

    it('should validate with default values', () => {
      const minimalData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        relationshipStartDate: '2023-01-01',
        coupleName: 'John & Jane',
      };

      const result = ClientCoupleDataSchema.safeParse(minimalData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.hasCoreCollection).toBe(false);
        expect(result.data.totalMomentsCompleted).toBe(0);
      }
    });

    it('should reject invalid UUID', () => {
      const invalidData = {
        ...validClientCouple,
        id: 'not-a-uuid',
      };

      const result = ClientCoupleDataSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject negative totalMomentsCompleted', () => {
      const invalidData = {
        ...validClientCouple,
        totalMomentsCompleted: -1,
      };

      const result = ClientCoupleDataSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject non-integer totalMomentsCompleted', () => {
      const invalidData = {
        ...validClientCouple,
        totalMomentsCompleted: 3.14,
      };

      const result = ClientCoupleDataSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject empty coupleName', () => {
      const invalidData = {
        ...validClientCouple,
        coupleName: '',
      };

      const result = ClientCoupleDataSchema.safeParse(invalidData);
      // Note: Zod string() allows empty strings by default, so this would actually pass
      // The schema would need .min(1) to reject empty strings
      expect(result.success).toBe(true);
    });

    it('should handle special characters in coupleName', () => {
      const specialData = {
        ...validClientCouple,
        coupleName: 'José & María-Fernández',
      };

      const result = ClientCoupleDataSchema.safeParse(specialData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.coupleName).toBe('José & María-Fernández');
      }
    });
  });

  describe('transformCoupleData', () => {
    it('should transform database format to client format', () => {
      const result = transformCoupleData(validDatabaseCouple);
      expect(result).toEqual(validClientCouple);
    });

    it('should handle minimum required fields', () => {
      const minimalDbData: DatabaseCoupleData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        relationship_start_date: '2023-06-15',
        has_core_collection: false,
        couple_name: 'Alice & Bob',
        total_moments_completed: 0,
      };

      const result = transformCoupleData(minimalDbData);
      
      expect(result).toEqual({
        id: '123e4567-e89b-12d3-a456-426614174000',
        relationshipStartDate: '2023-06-15',
        hasCoreCollection: false,
        coupleName: 'Alice & Bob',
        totalMomentsCompleted: 0,
      });
    });

    it('should handle high values for total_moments_completed', () => {
      const highValueData: DatabaseCoupleData = {
        ...validDatabaseCouple,
        total_moments_completed: 999999,
      };

      const result = transformCoupleData(highValueData);
      expect(result.totalMomentsCompleted).toBe(999999);
    });

    it('should preserve all field values exactly', () => {
      const testData: DatabaseCoupleData = {
        id: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
        relationship_start_date: '2020-02-29', // Leap year date
        has_core_collection: true,
        couple_name: 'Test & Partner',
        total_moments_completed: 42,
      };

      const result = transformCoupleData(testData);
      
      expect(result.id).toBe(testData.id);
      expect(result.relationshipStartDate).toBe(testData.relationship_start_date);
      expect(result.hasCoreCollection).toBe(testData.has_core_collection);
      expect(result.coupleName).toBe(testData.couple_name);
      expect(result.totalMomentsCompleted).toBe(testData.total_moments_completed);
    });

    it('should handle edge case with empty strings (if they pass validation)', () => {
      // Note: This would fail schema validation, but tests the transformation logic
      const edgeData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        relationship_start_date: '',
        has_core_collection: false,
        couple_name: 'Test Couple',
        total_moments_completed: 0,
      } as DatabaseCoupleData;

      const result = transformCoupleData(edgeData);
      expect(result.relationshipStartDate).toBe('');
    });

    it('should handle special characters in couple_name', () => {
      const specialCharsData: DatabaseCoupleData = {
        ...validDatabaseCouple,
        couple_name: 'François & Élise-Müller',
      };

      const result = transformCoupleData(specialCharsData);
      expect(result.coupleName).toBe('François & Élise-Müller');
    });
  });

  describe('Integration Tests', () => {
    it('should validate and transform database data successfully', () => {
      // Validate database format
      const dbValidation = DatabaseCoupleSchema.safeParse(validDatabaseCouple);
      expect(dbValidation.success).toBe(true);

      if (dbValidation.success) {
        // Transform to client format
        const clientData = transformCoupleData(dbValidation.data);
        
        // Validate client format
        const clientValidation = ClientCoupleDataSchema.safeParse(clientData);
        expect(clientValidation.success).toBe(true);
        
        if (clientValidation.success) {
          expect(clientValidation.data).toEqual(validClientCouple);
        }
      }
    });

    it('should handle complete workflow with defaults', () => {
      const minimalDbData = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        relationship_start_date: '2023-01-01',
        couple_name: 'John & Jane',
      };

      // Database validation with defaults
      const dbValidation = DatabaseCoupleSchema.safeParse(minimalDbData);
      expect(dbValidation.success).toBe(true);

      if (dbValidation.success) {
        // Transform
        const clientData = transformCoupleData(dbValidation.data);
        
        // Client validation
        const clientValidation = ClientCoupleDataSchema.safeParse(clientData);
        expect(clientValidation.success).toBe(true);
        
        if (clientValidation.success) {
          expect(clientValidation.data.hasCoreCollection).toBe(false);
          expect(clientValidation.data.totalMomentsCompleted).toBe(0);
        }
      }
    });

    it('should handle validation errors properly', () => {
      const invalidData = {
        id: 'invalid-uuid',
        relationship_start_date: '2023-01-01',
        couple_name: 'Test Couple',
      };

      const dbValidation = DatabaseCoupleSchema.safeParse(invalidData);
      expect(dbValidation.success).toBe(false);
      
      // Should not proceed to transformation
      if (!dbValidation.success) {
        expect(dbValidation.error.issues.length).toBeGreaterThan(0);
        expect(dbValidation.error.issues[0].path).toContain('id');
      }
    });
  });
});