import { z } from 'zod';

export const branchSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const holidaySchema = z.object({
  id: z.string(),
  date: z.date(),
  name: z.string(),
  country: z.string(),
  province: z.string().nullable(),
  createdAt: z.date(),
});

export const branchHolidaySchema = z.object({
  id: z.string(),
  branchId: z.string(),
  holidayId: z.string().nullable(),
  date: z.string().date(),
  name: z.string(),
  createdAt: z.date(),
  updateAt: z.date(),
  branch: branchSchema,
});

// For an array of branch holidays
export const branchHolidaysArraySchema = z
  .array(branchHolidaySchema)
  .nullable();

// TypeScript types inferred
export type Branch = z.infer<typeof branchSchema>;
export type Holiday = z.infer<typeof holidaySchema>;
export type BranchHoliday = z.infer<typeof branchHolidaySchema>;
export type BranchHolidayArray = z.infer<typeof branchHolidaysArraySchema>;
