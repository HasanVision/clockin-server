import { z } from 'zod';
import { SettingsLocationTypeEnum } from '../employee/employeeData.schema';

const templateBreakSchema = z.object({
  id: z.string(),
  name: z.string(),
  startTime: z.string(),
  durationMinutes: z.number(),
  endTime: z.string(),
});

const actualBreakSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  breakTemplateId: z.string().nullable(),
  startBreakTime: z.date().nullable(),
  endBreakTime: z.date().nullable(),
  duration: z.number().optional(),
  breakNote: z.string().nullable(),
  breakName: z.string(),
  progressStatus: z.enum(['in_progress', 'completed']),
});

// ===== Shift Schemas =====
const ShiftTemplateDaySchema = z.object({
  id: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  shiftTemplateBreaks: z.array(templateBreakSchema),
  grossDurationMinutes: z.number(),
  breaksDurationMinutes: z.number(),
  netDurationMinutes: z.number(),
  settingsLocationType: SettingsLocationTypeEnum,
  isOvernight: z.boolean(),
});

const actualShiftSchema = z.object({
  id: z.string(),
  shiftTemplateDayId: z.string().nullable(),
  isTemplateBased: z.boolean(),
  startTime: z.date(),
  endTime: z.date().nullable(),
  nameOther: z.string(),
  shiftNote: z.string().nullable(),
  status: z.enum(['in_progress', 'completed']),
  actualBreaks: z.array(actualBreakSchema),
  totalWorkedMinutes: z.number(),
  totalBreakMinutes: z.number(),
  netWorkedMinutes: z.number(),
  timezone: z.string(),
  localStartDate: z.string(),
});

const holidaySchema = z.object({
  id: z.string(),
  date: z.date(),
  isActive: z.boolean(),
  name: z.string(),
});

// ===== Daily Shift Entry =====
const dailyShiftDataSchema = z.object({
  date: z.string(), // YYYY-MM-DD
  template: ShiftTemplateDaySchema.nullable(),
  actual: z.array(actualShiftSchema),
  holiday: holidaySchema,
});

// ===== API Response Schema =====
export const CalendarDataResponseSchema = z.object({
  success: z.boolean(),

  dailyShiftData: z.array(dailyShiftDataSchema),
  message: z.string(),
});
// ===== TypeScript Types =====
export type TemplateBreak = z.infer<typeof templateBreakSchema>;
export type ActualBreak = z.infer<typeof actualBreakSchema>;
export type ShiftTemplateDay = z.infer<typeof ShiftTemplateDaySchema>;
export type ActualShift = z.infer<typeof actualShiftSchema>;
export type DailyShiftData = z.infer<typeof dailyShiftDataSchema>;
export type CalendarDataDataResponse = z.infer<
  typeof CalendarDataResponseSchema
>;
