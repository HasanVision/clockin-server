import { z } from 'zod';

// Break schema
const ShiftBreakTemplateResponseSchema = z.object({
  id: z.string(),
  shiftDayTemplateId: z.string(),
  name: z.string(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
     isEndNextDay: z.boolean().optional(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
});

// Weekday schema
const WeekdayResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
});

// Shift day schema
const ShiftDayTemplateResponseSchema = z.object({
  id: z.string(),
  shiftTemplateId: z.string(),
  weekdayId: z.string(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
   isEndNextDay: z.boolean().optional(),
  createdAt: z.string().datetime().optional(),
  updatedAt: z.string().datetime().optional(),
  shiftTemplateBreaks: z.array(ShiftBreakTemplateResponseSchema),
  weekday: WeekdayResponseSchema,
  isDeleted: z.boolean().optional(),
  isNew: z.boolean().optional(),
});

// Weekly hours schema
const WeeklyHoursSchema = z.object({
  net: z.string(),
  gross: z.string(),
  rawNet: z.number(),
  rawGross: z.number(),
});

// Statistics schema
const StatisticsSchema = z.object({
  employeeCount: z.number(),
  totalWeeklyHours: WeeklyHoursSchema,
});

// Main shift data schema
const ShiftDataSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  shiftName: z.string(),
  description: z.string(),
  isActive: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  shiftTemplatedays: z.array(ShiftDayTemplateResponseSchema),
  statistics: StatisticsSchema,
});

// Full response schema
const ShiftTemplateResponseSchema = z.object({
  success: z.boolean().optional(),
  data: z.object({
    shift: ShiftDataSchema, // Note: your response has "shift" nested inside "data"
    statistics: StatisticsSchema,
  }),
  message: z.string().optional(),
});

// Type exports
type ShiftTemplateResponse = z.infer<typeof ShiftTemplateResponseSchema>;
type ShiftBreakTemplateResponse = z.infer<
  typeof ShiftBreakTemplateResponseSchema
>;
type ShiftDayTemplateResponse = z.infer<typeof ShiftDayTemplateResponseSchema>;
type Weekday = z.infer<typeof WeekdayResponseSchema>;
type ShiftData = z.infer<typeof ShiftDataSchema>;

// Export schemas and types
export {
  ShiftBreakTemplateResponseSchema,
  ShiftDayTemplateResponseSchema,
  ShiftTemplateResponseSchema,
  WeekdayResponseSchema,
  ShiftDataSchema,
  StatisticsSchema,
  WeeklyHoursSchema,
};

export type {
  ShiftTemplateResponse,
  ShiftBreakTemplateResponse,
  ShiftDayTemplateResponse,
  Weekday,
  ShiftData,
};
