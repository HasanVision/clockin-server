// import { z } from 'zod';

// // ========== BREAK SCHEMA ==========
// const ShiftTemplateBreakSchema = z.object({
//   id: z.string(),
//   name: z.string(),
//   startTime: z.string().datetime(),
//   endTime: z.string().datetime(),
// });

// // ========== WEEKDAY SCHEMA ==========
// const WeekdaySchema = z.object({
//   id: z.string(),
//   name: z.string(),
// });

// // ========== SHIFT TEMPLATE DAY SCHEMA ==========
// const ShiftTemplateDaySchema = z.object({
//   id: z.string(),
//   weekday: WeekdaySchema,
//   startTime: z.string().datetime(),
//   endTime: z.string().datetime(),
//   shiftTemplateBreaks: z.array(ShiftTemplateBreakSchema),
// });

// // ========== SHIFT TEMPLATE SCHEMA ==========
// const ShiftTemplateSchema = z.object({
//   id: z.string(),
//   shiftName: z.string(),
//   description: z.string().nullable().optional(),
//   shiftTemplatedays: z.array(ShiftTemplateDaySchema),
// });

// // ========== EMPLOYEE SHIFT LOCATION SETTING SCHEMA ==========
// const EmployeeShiftLocationSettingSchema = z.object({
//   id: z.string(),
//   employeeShiftTemplateId: z.string(),
//   weekDayId: z.string(),
//   settingsLocationType: z.string(), // or z.enum(['REMOTE', 'ONSITE', 'HYBRID'])
//   isActive: z.boolean(),
//   createdAt: z.string().datetime(),
//   updatedAt: z.string().datetime(),
//   weekDay: WeekdaySchema,
// });

// // ========== MAIN EMPLOYEE SHIFT TEMPLATE SCHEMA ==========
// export const EmployeeShiftTemplateResponseSchema = z.object({
//   id: z.string(),
//   isActive: z.boolean(),
//   effectiveDate: z.string().datetime(),
//   shiftTemplate: ShiftTemplateSchema,
//   EmployeeShiftLocationSettings: z.array(EmployeeShiftLocationSettingSchema),
// });