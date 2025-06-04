import { z } from 'zod/v4';

/**
 * Database schema (snake_case) - mirrors the actual DB structure
 */
export const DatabaseCoupleSchema = z.object({
  id: z.uuid(),
  relationship_start_date: z.string(),
  has_core_collection: z.boolean().default(false),
  couple_name: z.string().nullable().default(null),
  current_streak: z.number().int().min(0).default(0),
  longest_streak: z.number().int().min(0).default(0),
  last_completed_at: z.iso.datetime().nullable().default(null),
});

/**
 * Client schema (camelCase) - what the frontend receives
 */
export const ClientCoupleDataSchema = z.object({
  id: z.uuid(),
  relationshipStartDate: z.string(),
  hasCoreCollection: z.boolean().default(false),
  coupleName: z.string().nullable(),
  currentStreak: z.number().int().min(0).default(0),
  longestStreak: z.number().int().min(0).default(0),
  lastCompletedAt: z.iso.datetime().nullable(),
});

export type DatabaseCoupleData = z.infer<typeof DatabaseCoupleSchema>;
export type CoupleData = z.infer<typeof ClientCoupleDataSchema>;

/**
 * Transforms database snake_case to client camelCase
 */
export function transformCoupleData(dbData: DatabaseCoupleData) {
  return {
    id: dbData.id,
    relationshipStartDate: dbData.relationship_start_date,
    hasCoreCollection: dbData.has_core_collection,
    coupleName: dbData.couple_name,
    currentStreak: dbData.current_streak,
    longestStreak: dbData.longest_streak,
    lastCompletedAt: dbData.last_completed_at,
  };
}
