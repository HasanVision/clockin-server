// src/schemas/statistics.schema.ts
import { z } from 'zod';

const TimeMetricsSchema = z.object({
  totalWorkedMinutes: z.number().nonnegative(),
  totalBreakMinutes: z.number().nonnegative(),
  netWorkedMinutes: z.number().nonnegative(),

  averageBreakDuration: z.number().nonnegative(),
});

const SummarySchema = z.object({
  totalShifts: z.number().nonnegative(),
  completedShifts: z.number().nonnegative(),
  inProgressShifts: z.number().nonnegative(),
  totalBreaks: z.number().nonnegative(),
  completedBreaks: z.number().nonnegative(),
  inProgressBreaks: z.number().nonnegative(),
});

const StatisticsSchema = z.object({
  summary: SummarySchema,
  timeMetrics: TimeMetricsSchema,
});

export const StatisticsResponseSchema = z.object({
  success: z.literal(true),
  statistics: StatisticsSchema,
  message: z.string(),
});

export const ErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.string(),
});

// TypeScript Types derived from Zod schemas

export type TimeMetrics = z.infer<typeof TimeMetricsSchema>;
export type Summary = z.infer<typeof SummarySchema>;
export type Statistics = z.infer<typeof StatisticsSchema>;
export type StatisticsResponse = z.infer<typeof StatisticsResponseSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
export type ApiResponse = StatisticsResponse | ErrorResponse;

// Utility function for parsing with proper typing
export function parseStatisticsResponse(data: unknown): StatisticsResponse {
  return StatisticsResponseSchema.parse(data);
}

export function parseErrorResponse(data: unknown): ErrorResponse {
  return ErrorResponseSchema.parse(data);
}
