import { z } from 'zod';

export const TrackerWeekendItemSchema = z.object({
  id: z.string(),
  weekDayId: z.string(), // was weekendDayId
  dayName: z.string(),
  branchId: z.string(),
  isWeekend: z.boolean(),
  weekDay: z.object({
    id: z.string(),
    name: z.string(),
  }),
});

export const TrackerWeekendSchema = z.object({
  id: z.string(),
  branch: z.object({
    BranchWeekend: z.array(TrackerWeekendItemSchema),
  }),
});

export const TrackerEmployeeWeekendResponseSchema = z.object({
  success: z.boolean(),
  weekend: TrackerWeekendSchema,
  message: z.string(),
});

// Types
export type TrackerWeekendItem = z.infer<typeof TrackerWeekendItemSchema>;
export type TrackerWeekend = z.infer<typeof TrackerWeekendSchema>;
export type TrackerWeekendResponse = z.infer<
  typeof TrackerEmployeeWeekendResponseSchema
>;
