import { z } from 'zod';
import { EmploymentTypeEnum } from './employee.schema';
import {
  CurrencyEnum,
  ValidationResponseSchema,
  WageSystemEnum,
} from './employee-details/compensation.schema';
import { RoleEnum, StatusEnum } from '../../zod/base.schema';
import { PayrollDataSchema } from './payroll.schemas';

export const ScheduleTypeEnum = z.enum(['ON_SITE', 'HYBRID', 'REMOTE', 'UNKNOWN']);

export type ScheduleType = z.infer<typeof ScheduleTypeEnum>;

export const EmployeeProfileSchema = z.object({
  id: z.string(),
  profileName: z.string(),
  emergencyContactName: z.string().nullable(),
  emergencyContactPhone: z.string().nullable(),
  emergencyContactRelation: z.string().nullable(),
  profileRole: RoleEnum,
  profileStatus: StatusEnum,
  profileImage: z.object({ url: z.string() }).nullable().optional(),
});

export const BreakSchema = z.object({
  id: z.string(),
  name: z.string(),
  startTime: z.date(),
  endTime: z.date(),
});

export const SettingsLocationTypeEnum = z.enum(['ON_SITE', 'REMOTE']);

export type SettingsLocationType = z.infer<typeof SettingsLocationTypeEnum>;
//-------------------------------------------------------
export const WeekDaySchema = z.object({
  id: z.string(),

  name: z.string(),
});
export const EmployeeShiftLocationSettingSchema = z.object({
  id: z.string(),

  employeeShiftTemplateId: z.string(),

  weekDayId: z.string(),

  settingsLocationType: SettingsLocationTypeEnum,

  isActive: z.boolean(),

  createdAt: z.string().datetime(),

  updatedAt: z.string().datetime(),

  weekDay: WeekDaySchema,
});
export const ShiftTemplateBreakSchema = z.object({
  id: z.string(),

  name: z.string(),

  startTime: z.string().datetime(),

  endTime: z.string().datetime(),
});
export const ShiftTemplateDaySchema = z.object({
  id: z.string(),

  weekday: WeekDaySchema,

  startTime: z.string().datetime(),

  endTime: z.string().datetime(),

  shiftTemplateBreaks: z.array(ShiftTemplateBreakSchema),
});
export const ShiftTemplateSchema = z.object({
  id: z.string(),

  shiftName: z.string(),

  description: z.string().nullable().optional(),

  shiftTemplatedays: z.array(ShiftTemplateDaySchema),
});
export const EmployeeShiftTemplateSchema = z.object({
  id: z.string(),

  effectiveDate: z.string().datetime(),

  isActive: z.boolean(),

  scheduleTypeEnum: ScheduleTypeEnum,

  EmployeeShiftLocationSettings: z.array(EmployeeShiftLocationSettingSchema),

  shiftTemplate: ShiftTemplateSchema,
});

//-----------------------------------------------------

export const EmploymentTypeSchema = z.object({
  startOn: z.string().datetime(),
  employmentType: EmploymentTypeEnum,
  endBy: z.string().datetime().nullable(),
  isActive: z.boolean(),
});

export const EmployeedStatusSchema = z.object({
  id: z.string(),
  status: z.string(),
  description: z.string().nullable(),
});
export const PayDateStatusEnum = z.enum(['PASSED', 'CURRENT', 'FUTURE', 'CANCELED']);

export const PayDateSchema = z.object({
  id: z.string(),
  isActive: z.boolean(),
  employeeId: z.string(),
  startsOn: z.date(),
  endsOn: z.date(),
  canceledOn: z.string().datetime(),
  status: PayDateStatusEnum,
  payroll: z.array(PayrollDataSchema),
});

export const EmployeeBasicSchema = z.object({
  id: z.string(),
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
  id: z.string().min(1, 'id is required'),
  weekDayId: z.string().min(1, 'weekDayId is required'),
  branchId: z.string().min(1, 'branchId is required'),
  dayName: z.string().min(1, 'dayName is required'),
  isWeekend: z.boolean(),
  weekDay: z
    .object({
      id: z.string(),
      name: z.string(),
    })
    .optional(),
});

export const BranchHolidaySchema = z.object({
  date: z.string().date(),
  name: z.string(),
});

const BranchAddressResponse = z.object({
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
});

export const BranchSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  phone: z.string().nullable(),
  email: z.string().nullable(),
  branchaddress: BranchAddressResponse,
  website: z.string().nullable(),
  OvertimeRule: OvertimeRuleSchema,
  BranchWeekend: z.array(BranchWeekendSchema).nullable(),
  BranchHoliday: z.array(BranchHolidaySchema).nullable(),
});

// New: Calculation Breakdown for Pay Data
export const HourlyCalculationBreakdownSchema = z.object({
  source: z.enum(['HOURLY', 'SALARY_CONVERTED', 'DEFAULT']),
  explanation: z.string(),
  formula: z.string().optional(),
  monthlySalary: z.number().optional(),
  monthlySalaryFormatted: z.string().optional().nullable(),
  weeklyHours: z.number().optional(),
  hourlyRateFormatted: z.string(),
  workingDaysPerWeek: z.number().optional(),
  averageWorkingDaysPerMonth: z.number().optional(),
  averageWorkingHoursPerMonth: z.number().optional(),
  calculatedHourlyRate: z.number().optional(),
  calculatedHourlyRateFormatted: z.number().optional(),
  hourlyRate: z.number().optional(),
});

export const PayDataSchema = z.object({
  hourlyWage: z.number().nullable(),
  initialWeeklyHours: z.number().nullable(),
  wageSystem: WageSystemEnum,
  currencyEnum: CurrencyEnum,
  formattedHourlyWage: z.string(),
  formattedMonthlySalary: z.string().nullable(),
  hourlyCalculationBreakdown: HourlyCalculationBreakdownSchema.optional(),

  status: PayDataStatusEnum,
  monthlySalaray: z.number().nullable(),
  calculatedHourlyWage: z.number().optional(),
  _calculationBreakdown: HourlyCalculationBreakdownSchema.optional(),

  validation: ValidationResponseSchema,
});

export const EmployeeCurrentPayPeriodSchema = z.object({
  id: z.string(),
  startsOn: z.union([z.string().datetime(), z.date()]),
  endsOn: z.union([z.string().datetime(), z.date()]),
  status: z.string(),
});

export const EmployeeStatsPaySchema = z.object({
  wageSystem: WageSystemEnum.nullable(),
  currency: CurrencyEnum.nullable(),
  hourlyWage: z.number(),
  monthlySalary: z.number().nullable(),
  initialWeeklyHours: z.number().nullable(),
});

export const EmployeeStatsCostSchema = z.object({
  estimatedScheduledCost: z.number(),
  estimatedWorkedCost: z.number(),
  estimatedLateCost: z.number(),
  estimatedLostNoShowCost: z.number(),
  costDifference: z.number(),
});

export const EmployeeStatsScheduleSchema = z.object({
  shiftTemplateId: z.string().nullable(),
  shiftName: z.string().nullable(),
  timezone: z.string(),
  payPeriodDayCount: z.number(),
  scheduledWorkingDayCount: z.number(),
});

export const EmployeeStatsSummarySchema = z.object({
  payPeriodDays: z.number(),
  scheduledWorkingDays: z.number(),
  scheduledShifts: z.number(),
  totalShifts: z.number(),
  completedShifts: z.number(),
  inProgressShifts: z.number(),
  noShowShifts: z.number(),
  totalScheduledMinutes: z.number(),
  totalWorkedMinutes: z.number(),
  totalScheduledHours: z.number(),
  totalWorkedHours: z.number(),
  lateShifts: z.number(),
  totalLateMinutes: z.number(),
  averageLateMinutes: z.number(),
  lateReportedCount: z.number(),
  absentReportedCount: z.number(),
  pendingActionCount: z.number(),
});

export const HoursByDayChartItemSchema = z.object({
  date: z.string(),
  minutes: z.number(),
  hours: z.number(),
  estimatedCost: z.number(),
});

export const ScheduledVsActualChartItemSchema = z.object({
  date: z.string(),
  scheduledMinutes: z.number(),
  actualMinutes: z.number(),
  scheduledHours: z.number(),
  actualHours: z.number(),
  scheduledCost: z.number(),
  actualCost: z.number(),
});

export const CostSummaryItemSchema = z.object({
  label: z.string(),
  amount: z.number(),
});

export const LateNoShowSummaryItemSchema = z.object({
  label: z.string(),
  count: z.number(),
});

export const EmployeeStatsChartsSchema = z.object({
  hoursByDay: z.array(HoursByDayChartItemSchema),
  scheduledVsActualByDay: z.array(ScheduledVsActualChartItemSchema),
  lateNoShowSummary: z.array(LateNoShowSummaryItemSchema),
  costSummary: z.array(CostSummaryItemSchema),
});

export const EmployeeCurrentPayPeriodStatsSchema = z
  .object({
    currentPayPeriod: EmployeeCurrentPayPeriodSchema,
    schedule: EmployeeStatsScheduleSchema,
    pay: EmployeeStatsPaySchema,
    cost: EmployeeStatsCostSchema,
    summary: EmployeeStatsSummarySchema,
    charts: EmployeeStatsChartsSchema,
  })
  .nullable();

export type EmployeeCurrentPayPeriodStats = z.infer<typeof EmployeeCurrentPayPeriodStatsSchema>;

export const AttendanceActionEnum = z.enum(['LATE', 'ABSENT']);
export const AcknowledgementStatusEnum = z.enum(['PENDING', 'ACKNOWLEDGED']);

export const AttendanceShiftSchema = z.object({
  shiftTemplateDayId: z.string(),
  weekday: z.object({
    id: z.string(),
    name: z.string(),
  }),
  scheduledStartTime: z.string().datetime(),
  scheduledEndTime: z.string().datetime(),
  shiftTemplate: z.object({
    id: z.string(),
    shiftName: z.string(),
    timezone: z.string(),
  }),
});

export const AcknowledgedByManagerSchema = z.object({
  id: z.string(),
  profileId: z.string(),
  profileName: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
});

export const EmployeeShiftAttendanceActionSchema = z.object({
  id: z.string(),
  employeeId: z.string(),
  attendanceAction: AttendanceActionEnum,
  acknowledgementStatus: AcknowledgementStatusEnum,
  note: z.string().nullable(),
  managerNote: z.string().nullable(),
  acknowledgedByManager: AcknowledgedByManagerSchema.nullable(),
  estimatedArrivalTime: z.string().datetime().nullable(),
  acknowledgedAt: z.string().datetime().nullable(),
  acknowledgedBy: z.string().nullable(),
  createdAt: z.string().datetime(),
  shift: AttendanceShiftSchema,
});

export const EmployeeShiftAttendanceResponseSchema = z.object({
  employeeId: z.string(),
  totalActions: z.number(),
  pendingCount: z.number(),
  acknowledgedCount: z.number(),
  lateCount: z.number(),
  absenceCount: z.number(),
  actions: z.array(EmployeeShiftAttendanceActionSchema),
});

// ==================== Shift Edit Request Schemas ====================

export const ShiftEditStatusEnum = z.enum(['PENDING', 'APPROVED', 'REJECTED', 'AUTO_APPLIED']);
export type ShiftEditStatus = z.infer<typeof ShiftEditStatusEnum>;

export const ShiftEditBreakDisputeSchema = z.object({
  id: z.string(),
  breakId: z.string(),
  editStatus: ShiftEditStatusEnum,
  originalStart: z.string().datetime().nullable(),
  originalEnd: z.string().datetime().nullable(),
  disputedStart: z.string().datetime().nullable(),
  disputedEnd: z.string().datetime().nullable(),
  adjustedStart: z.string().datetime().nullable(),
  adjustedEnd: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
});

export type ShiftEditBreakDispute = z.infer<typeof ShiftEditBreakDisputeSchema>;

export const ShiftEditRequestInitiatorSchema = z.object({
  id: z.string(),
  profileName: z.string(),
  profileRole: RoleEnum,
  fullName: z.string(),
});

export type ShiftEditRequestInitiator = z.infer<typeof ShiftEditRequestInitiatorSchema>;

export const ShiftEditRequestResolverSchema = z.object({
  id: z.string(),
  profileId: z.string(),
  profileName: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  fullName: z.string(),
});

export type ShiftEditRequestResolver = z.infer<typeof ShiftEditRequestResolverSchema>;

export const ShiftEditRequestSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  editStatus: ShiftEditStatusEnum,
  reason: z.string(),
  evidenceNote: z.string().nullable(),
  createdAt: z.string().datetime(),
  resolvedAt: z.string().datetime().nullable(),
  resolutionNote: z.string().nullable(),

  // Original times
  originalShiftStartTime: z.string().datetime().nullable(),
  originalShiftEndTime: z.string().datetime().nullable(),

  // Disputed (requested) times
  disputedShiftStartTime: z.string().datetime().nullable(),
  disputedShiftEndTime: z.string().datetime().nullable(),

  // Adjusted times (for approved/auto-applied)
  adjustedStartTime: z.string().datetime().nullable(),
  adjustedEndTime: z.string().datetime().nullable(),

  // Who initiated
  initiatedBy: ShiftEditRequestInitiatorSchema,
  initiatedByType: RoleEnum,

  // Who resolved (if resolved)
  resolvedBy: ShiftEditRequestResolverSchema.nullable(),

  // Break disputes
  breakDisputes: z.array(ShiftEditBreakDisputeSchema),
});

export type ShiftEditRequest = z.infer<typeof ShiftEditRequestSchema>;

export const ShiftEditSummarySchema = z.object({
  totalRequests: z.number(),
  pendingRequests: z.number(),
  approvedRequests: z.number(),
  rejectedRequests: z.number(),
  autoAppliedRequests: z.number(),
  totalBreakDisputes: z.number(),
});

export type ShiftEditSummary = z.infer<typeof ShiftEditSummarySchema>;

export const EmployeeShiftEditsResponseSchema = z.object({
  employeeId: z.string(),
  summary: ShiftEditSummarySchema,
  requests: z.array(ShiftEditRequestSchema),
});

export type EmployeeShiftEditsResponse = z.infer<typeof EmployeeShiftEditsResponseSchema>;

// ==================== Updated Root Schema ====================

export const RootSchema = z.object({
  branch: BranchSchema,
  employee: EmployeeBasicSchema,
  employeeShiftAttendence: EmployeeShiftAttendanceResponseSchema,
  employeeShiftTemplate: EmployeeShiftTemplateSchema,
  employmentType: EmploymentTypeSchema,
  payData: PayDataSchema,
  payDates: z.array(PayDateSchema).nullable().optional(),
  payDatesValidation: ValidationResponseSchema,
  profile: EmployeeProfileSchema,
  shiftEdits: EmployeeShiftEditsResponseSchema,
  status: EmployeedStatusSchema,

  stats: EmployeeCurrentPayPeriodStatsSchema,
});

// TypeScript Types
export type EmployeeRoot = z.infer<typeof RootSchema>;
export type PayDataStatus = z.infer<typeof PayDataStatusEnum>;
export type EmployeeBasic = z.infer<typeof EmployeeBasicSchema>;
export type EmployeeProfile = z.infer<typeof EmployeeProfileSchema>;
export type ModalityBranch = z.infer<typeof BranchSchema>;
export type EmployeedModalityStatus = z.infer<typeof EmployeedStatusSchema>;
export type ModalityEmploymentType = z.infer<typeof EmploymentTypeSchema>;
export type EmployeeShiftTemplateWrapper = z.infer<typeof EmployeeShiftTemplateSchema>;
export type ModalityShiftTemplateDay = z.infer<typeof ShiftTemplateDaySchema>;
export type ModalityBreak = z.infer<typeof BreakSchema>;
export type EmployeePayDate = z.infer<typeof PayDateSchema>;
export type EmployeePayData = z.infer<typeof PayDataSchema>;
export type EmployeeShiftAttendanceAction = z.infer<typeof EmployeeShiftAttendanceActionSchema>;
export type AcknowledgementStatus = z.infer<typeof AcknowledgementStatusEnum>;
export type AttendanceAction = z.infer<typeof AttendanceActionEnum>;
export type HourlyCalculationBreakdown = z.infer<typeof HourlyCalculationBreakdownSchema>;
