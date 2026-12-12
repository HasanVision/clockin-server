import { z } from 'zod';

export const BranchWeekendItemSchema = z.object({
  id: z.string(),
  weekDayId: z.string(),
  dayName: z.string(),
  branchId: z.string(),
  isWeekend: z.boolean(),
});

export const BranchWeekendUpdateSchema = z.object({
  weekDayId: z.string(), // Changed from weekendDayId to weekDayId
  isWeekend: z.boolean(),
});

export const BranchWeekendResponseSchema = z.array(BranchWeekendItemSchema);
export const BranchWeekendUpdateRequestSchema = z.object({
  updates: z.array(BranchWeekendUpdateSchema),
});

// Types
export type BranchWeekendItem = z.infer<typeof BranchWeekendItemSchema>;
export type BranchWeekendResponse = z.infer<typeof BranchWeekendResponseSchema>;
export type BranchWeekendUpdate = z.infer<typeof BranchWeekendUpdateSchema>;
