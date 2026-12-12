import { z } from 'zod';
import { EmploymentTypeEnum } from '../employee/employee.schema';
import {
  CurrencyEnum,
  ValidationResponseSchema,
  WageSystemEnum,
} from '../employee/employee-details/compensation.schema';
import { SettingsLocationTypeEnum } from '../employee/employeeData.schema';
import { CurrencyConfigSchema } from '../employee/employee-details/currency.schema';
export const AddressSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  name: z.string(),
  lat: z.number(),
  lon: z.number(),
  street: z.string().nullable(),
  city: z.string().nullable(),
  state: z.string().nullable(),
  country: z.string().nullable(),
  postalCode: z.string().nullable(),
  houseNumber: z.string().nullable(),
  isPrimary: z.boolean(),
  isActive: z.boolean(),
  isVerified: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
  // Optional fields that might be null
  bboxEast: z.number().nullable().optional(),
  bboxNorth: z.number().nullable().optional(),
  bboxSouth: z.number().nullable().optional(),
  bboxWest: z.number().nullable().optional(),
  importance: z.number().nullable().optional(),
  neighbourhood: z.string().nullable().optional(),
  osmId: z.string().nullable().optional(),
  osmType: z.string().nullable().optional(),
  placeId: z.string().nullable().optional(),
  placeRank: z.number().nullable().optional(),
  quarter: z.string().nullable().optional(),
  stateDistrict: z.string().nullable().optional(),
  isoCode: z.string().nullable().optional(),
});
export const BreakSchema = z.object({
  name: z.string(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
});

export const ShiftTemplateDaySchema = z.object({
  weekday: z.object({ name: z.string() }),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  settingsLocationType:SettingsLocationTypeEnum,
  shiftTemplateBreaks: z.array(BreakSchema),
});

export const ShiftTemplateSchema = z.object({
  shiftName: z.string(),
  description: z.string().nullable(),
  shiftTemplatedays: z.array(ShiftTemplateDaySchema),
});

export const ShiftTemplateWrapperSchema = z.object({
  isActive: z.boolean(),
  shiftTemplate: ShiftTemplateSchema,
});

export const EmploymentTypeSchema = z.object({
  startOn: z.string().datetime(),
  employmentType: EmploymentTypeEnum, // fallback if needed
  endBy: z.string().datetime().nullable(),
  isActive: z.boolean(),
});

export const StatusSchema = z.object({
  status: z.string(),
  description: z.string().nullable(),
});

export const PayDateSchema = z.object({
  id: z.string(),
  isActive: z.boolean(),

  startsOn: z.string().datetime(),
  endsOn: z.string().datetime(),
});

export const ModalityEmployeeSchema = z.object({
  createdAt: z.string().datetime(),
  position: z.string().nullable(),
  department: z.string().nullable(),
  employmentNo: z.string().nullable(),
  jobTitle: z.string().nullable(),

  workEmail: z.string().nullable(),
  workPhone: z.string().nullable(),
  extension: z.string().nullable(),
});

export const PayDataStatusEnum = z.enum(['CURRENT', 'HISTORICAL']);

export const OvertimeRuleSchema = z.object({
  isActive: z.boolean(),
  weeklyThresholdHours: z.number(),
  dailyThresholdHours: z.number(),
  doubleTimeDailyHours: z.number(),
  overtimeMultiplier: z.number(),
  doubleTimeMultiplier: z.number(),
  holidayMultiplier: z.number(),
});
export const BranchWeekendSchema = z.object({
  dayName: z.string(),
});
export const BranchHolidaySchema = z.object({
  date: z.string().date(),
  name: z.string(),
});
export const BranchSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  website: z.string().nullable(),
  branchaddress: AddressSchema,
  OvertimeRule: OvertimeRuleSchema,
  BranchWeekend: z.array(BranchWeekendSchema).nullable(),
  BranchHoliday: z.array(BranchHolidaySchema).nullable(),
  businessCurrency:CurrencyConfigSchema,
  businessCurrencyCode:CurrencyEnum,
   currencyLockedAt:  z
    .union([z.string().datetime({ offset: true }), z.date()])
    .nullable(),
});

export const ProfileShiftNotificationSettingsSchema = z.object({
  id: z.string().cuid(),
  profileId: z.string().cuid(),
  workRemindersEnabled: z.boolean(),
  shiftStartReminderEnabled: z.boolean(),
  shiftEndReminderEnabled: z.boolean(),
  breakStartReminderEnabled: z.boolean(),
  breakEndReminderEnabled: z.boolean(),
  missedClockOutReminderEnabled: z.boolean(),
  vibrateEnabled: z.boolean(),
  soundEnabled: z.boolean(),

});


const PayDataSchema = z.object({
  hourlyWage: z.number().nullable(),
  initialWeeklyHours: z.number().nullable(),
  wageSystem: WageSystemEnum,
  Currency: CurrencyEnum,
  status: PayDataStatusEnum,
  monthlySalaray: z.number().nullable(),
});
export const RootSchema = z.object({
  employee: ModalityEmployeeSchema,
  shiftNotificationSettings:ProfileShiftNotificationSettingsSchema ,
  branch: BranchSchema,
  status: StatusSchema,
  employmentType: EmploymentTypeSchema,
  shiftTemplate: ShiftTemplateWrapperSchema,
  payDates: z.array(PayDateSchema),
  payData: PayDataSchema,
  payDatesValidation: ValidationResponseSchema,
});

export type ModalityRoot = z.infer<typeof RootSchema>;
export type PayDataStatus = z.infer<typeof PayDataStatusEnum>;
export type ModalityEmployee = z.infer<typeof ModalityEmployeeSchema>;
export type ModalityBranch = z.infer<typeof BranchSchema>;
export type ModalityStatus = z.infer<typeof StatusSchema>;
export type ModalityEmploymentType = z.infer<typeof EmploymentTypeSchema>;
export type ModalityShiftTemplate = z.infer<typeof ShiftTemplateSchema>;
export type ModalityShiftTemplateDay = z.infer<typeof ShiftTemplateDaySchema>;
export type ModalityBreak = z.infer<typeof BreakSchema>;
export type ModalityPayDate = z.infer<typeof PayDateSchema>;
export type ModalityPayData = z.infer<typeof PayDataSchema>;
