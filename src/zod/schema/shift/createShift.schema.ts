import { z } from 'zod';
import { WeekdayResponseSchema } from './shiftResponse.schema';
const CreateShiftBreakTemplateSchema = z.object({
  id: z.string(),
  shiftDayTemplateId: z.string(),
  name: z.string(),
   isEndNextDay: z.boolean().optional(),
  startTime: z.date(),
  endTime: z.date(),
});

const CreateShiftDayTemplateSchema = z.object({
  id: z.string(),
  name: z.string(),
  weekdayId: z.string(),
  shiftTemplateId: z.string().optional(),
     isEndNextDay: z.boolean().optional(),
  startTime: z.date(),
  endTime: z.date(),
  shiftTemplateBreaks: z.array(CreateShiftBreakTemplateSchema),
  isNew: z.boolean().optional(),
});

const CreateShiftTemplateSchema = z.object({
  branchId: z.string(),
  shiftName: z.string(),
  description: z.string().nullable().optional(),
   isEndNextDay: z.boolean().optional(),
  shiftTemplatedays: z.array(CreateShiftDayTemplateSchema),
  isDeleted: z.boolean().optional(),
  isNew: z.boolean().optional(),
});

export {
  CreateShiftBreakTemplateSchema,
  CreateShiftDayTemplateSchema,
  CreateShiftTemplateSchema,
};
type CreateShiftTemplate = z.infer<typeof CreateShiftTemplateSchema>;
type CreateShiftBreakTemplate = z.infer<typeof CreateShiftBreakTemplateSchema>;
type CreateShiftDayTemplate = z.infer<typeof CreateShiftDayTemplateSchema>;
type Weekday = z.infer<typeof WeekdayResponseSchema>;

export type {
  CreateShiftBreakTemplate,
  CreateShiftDayTemplate,
  CreateShiftTemplate,
  Weekday,
};
