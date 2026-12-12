import { z } from "zod";
import { branchHolidaySchema } from "../branch/holiday.schema";
import { RoleEnum } from "../../zod/base.schema";

export const DisputeStatusEnum = z.enum([
  "PENDING",
  "APPROVED",
  "REJECTED",
  "AUTO_APPLIED",
]);
export const EditStatus = z.enum([
  "PENDING",
  "APPROVED",
  "REJECTED",
  "AUTO_APPLIED",
]);

export const ShiftEditBreakDisputeSchema = z.object({
  id: z.string(),
  shiftEditId: z.string(),
  editStatus: EditStatus,
  breakId: z.string().nullable(),
  disputedStart: z.string().datetime().nullable(),
  disputedEnd: z.string().datetime().nullable(),
  adjustedStart: z.string().datetime().nullable(),
  adjustedEnd: z.string().datetime().nullable(),
  // New fields
  originalStart: z.string().datetime().nullable(),
  originalEnd: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const ShiftEditRequestSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  editStatus: DisputeStatusEnum,
  initiatedById: z.string(),
  initiatedByType: RoleEnum,
  disputedShiftStartTime: z.string().datetime().nullable(),
  disputedShiftEndTime: z.string().datetime().nullable(),
  reason: z.string().nullable(),
  evidenceNote: z.string().nullable(),
  resolvedById: z.string().nullable(),
  resolutionNote: z.string().nullable(),
  resolvedAt: z.string().datetime().nullable(),
  adjustedStartTime: z.string().datetime().nullable(),
  adjustedEndTime: z.string().datetime().nullable(),
  // New fields
  originalShiftStartTime: z.string().datetime().nullable(),
  originalShiftEndTime: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  ShiftEditBreakDispute: z.array(ShiftEditBreakDisputeSchema).optional(),
});

// Shift Schema
const PayDateBreakSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  breakTemplateId: z.string().nullable(),
  scheduledStartBreak: z.string().datetime().nullable(),
  scheduledEndBreak: z.string().datetime().nullable(),
  startBreakTime: z.string().datetime().nullable(),
  endBreakTime: z.string().datetime().nullable(),
  progressStatus: z.enum(["in_progress", "completed"]),
  breakName: z.string().nullable(),
  breakNote: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const OvertimeRulesSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  dailyThresholdHours: z.number(),
  doubleTimeDailyHours: z.number(),
  doubleTimeMultiplier: z.number(),
  overtimeMultiplier: z.number(),
  weeklyThresholdHours: z.number(),
  isActive: z.boolean(),
});

const PayDateDetailsSchema = z.object({
  id: z.string(),
  isActive: z.boolean(),
  processed: z.boolean(),
  startsOn: z.string().datetime(),
  endsOn: z.string().datetime(),
  employeeId: z.string(),
  status: z.string(),
});

export const WeeklyBreakdownSchema = z.object({
  weekNumber: z.number().int().positive(),
  totalHours: z.number().nonnegative(),
  totalRegularHours: z.number().nonnegative(),
  totalOvertimeHours: z.number().nonnegative(),
  totalDoubleTimeHours: z.number().nonnegative(),
  totalPremiumHours: z.number().nonnegative(),
  shiftCount: z.number().int().nonnegative(),
});

// Calculation Breakdown Schemas
const HourlyRateConversionDetailsSchema = z.object({
  monthlySalary: z.number(),
  weeklyHours: z.number(),
  workingDaysPerWeek: z.number(),
  averageWorkingDaysPerMonth: z.number(),
  averageWorkingHoursPerMonth: z.number(),
  formula: z.string(),
});

const HourlyRateSchema = z.object({
  baseRate: z.number(),
  source: z.enum(["HOURLY", "SALARY_CONVERTED", "DEFAULT"]),
  conversionDetails: HourlyRateConversionDetailsSchema.optional(),
});

const OvertimeCalculationStepsSchema = z.object({
  dailyThreshold: z.number(),
  doubleTimeThreshold: z.number(),
  weeklyThreshold: z.number(),
  dayHoursBeforeShift: z.number(),
  regularAvailable: z.number(),
  overtimeAvailableBeforeDoubleTime: z.number(),
  cumulativeWeeklyHoursBeforeShift: z.number(),
  weeklyOvertimeAdjustment: z.number(),
});

const OvertimeRatesSchema = z.object({
  regularRate: z.number(),
  overtimeRate: z.number(),
  doubleTimeRate: z.number(),
  holidayRate: z.number().optional(),
});

const OvertimeCalculationSchema = z.object({
  shiftId: z.string(),
  shiftDate: z.string(),
  regularHours: z.number(),
  overtimeHours: z.number(),
  doubleTimeHours: z.number(),
  calculationSteps: OvertimeCalculationStepsSchema,
  rates: OvertimeRatesSchema,
  isHoliday: z.boolean(),
});

const SummaryBreakdownFormulasSchema = z.object({
  regularEarnings: z.string(),
  overtimeEarnings: z.string(),
  holidayEarnings: z.string(),
});

const SummaryBreakdownSchema = z.object({
  totalRegularEarnings: z.string(),
  totalOvertimeEarnings: z.string(),
  totalHolidayEarnings: z.string(),
  formulas: SummaryBreakdownFormulasSchema,
});

const CalculationBreakdownSchema = z.object({
  hourlyRate: HourlyRateSchema,
  overtimeCalculations: z.array(OvertimeCalculationSchema),
  summaryBreakdown: SummaryBreakdownSchema,
});

export const ActualShiftManagerActionSchema = z.object({
  id: z.string(),
  actualShiftId: z.string(),
  managerId: z.string(),
  profileId: z.string(),
  actionType: z.enum(["END_SHIFT", "EDIT_SHIFT"]), // Add other types as needed
  endReason: z.string().nullable(),
  previousEndTime: z.string().datetime().nullable(),
  newEndTime: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
});

export const PayDateActualShiftSchema = z.object({
  id: z.string(),
  shiftTemplateDayId: z.string().nullable(),
  isTemplateBased: z.boolean(),
  startTime: z.string().datetime(),
  endTime: z.string().datetime().nullable(),
  nameOther: z.string().nullable(),
  scheduledStartShift: z.string().datetime().nullable(),
  scheduledEndShift: z.string().datetime().nullable(),
  employeeId: z.string(),
  payDateId: z.string(),
  payDataId: z.string(),
  actualShiftTimezone: z.string(),
  isDeleted: z.boolean(),
  entryMethod: z.string(),
  status: z.enum(["in_progress", "completed"]),
  shiftType: z.enum(["regular", "overtime"]),
  profileId: z.string(),
  overTimeRuleId: z.string().nullable(),
  ISOWeekNumber: z.number(),
  branchHolidayId: z.string().nullable(),
  shiftNote: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  actualShiftManagerActions: z.array(ActualShiftManagerActionSchema).optional(),
  // Calculated fields
  grossShiftDurationMinutes: z.number(),
  netShiftDurationMinutes: z.number(),
  netShiftDurationHours: z.number(),
  breakCount: z.number(),
  shiftTotalbreakDurationMinutes: z.number(),
  minLate: z.number(),
  minEarly: z.number(),
  onTimeArrived: z.boolean(),
  onTimeLeft: z.boolean(),
  scheduledDurationMinutes: z.number(),
  timelinessScore: z.number(),
  // Earnings fields
  overtimeEarnings: z.number(),
  cumulativeWeeklyHours: z.number(),
  overtimeHours: z.number(),
  doubleTimeHours: z.number(),
  earnings: z.number(),
  premiumHours: z.number(),
  totalEarnings: z.number(),
  isHoliday: z.boolean(),
  regularHours: z.number(),
  // Relations
  holiday: branchHolidaySchema.nullable(),
  overtimeRules: OvertimeRulesSchema.nullable(),
  actualBreaks: z.array(PayDateBreakSchema).optional(),
  ShiftEditRequest: z.array(ShiftEditRequestSchema).optional(),
  totalEarningsFormatted: z.string(),
  hourlyRateFormatted: z.string(),
  earningsFormatted: z.string(),
  overtimeEarningsFormatted: z.string(),

  payData: z
    .object({
      id: z.string(),
      status: z.string(),
      employeeId: z.string(),
      canceledOn: z.string().datetime().nullable(),
      hourlyWage: z.number(),
      initialWeeklyHours: z.number().nullable(),
      monthlySalaray: z.number().nullable(),
      wageSystem: z.string(),
      Currency: z.string(),
      createdAt: z.string().datetime(),
      updatedAt: z.string().datetime(),
    })
    .optional(),
});

const SummarySchema = z.object({
  totalBreakCount: z.number(),
  totalBreakDurationMinutes: z.number(),
  totalBreakDurationHours: z.number(),
  totalGrossDurationMinutes: z.number(),
  totalGrossDurationHours: z.number(),
  totalNetDurationMinutes: z.number(),
  totalNetDurationHours: z.number(),
  totalShifts: z.number(),
  averageTimelinessScore: z.number(),
  holidayShifts: z.number(),
  onTimeArrivalCount: z.number(),
  onTimeArrivalRate: z.number(),
  onTimeDepartureCount: z.number(),
  onTimeDepartureRate: z.number(),
  totalEarnings: z.number(),
  totalHolidayEarnings: z.number(),
  totalMinutesEarly: z.number(),
  totalHolidayHours: z.number(),
  totalMinutesLate: z.number(),
  totalDoubleTimeHours: z.number(),
  totalOvertimeEarnings: z.number(),
  totalRegularEarnings: z.number(),
  totalOvertimeHours: z.number(),
  totalPremiumHours: z.number(),
  totalRegularHours: z.number(),
  weeklyBreakdown: z.array(WeeklyBreakdownSchema),
  totalRegularEarningsFormatted: z.string(),
  totalOvertimeEarningsFormatted: z.string(),
  totalHolidayEarningsFormatted: z.string(),
  totalEarningsFormatted: z.string().nullable(),
});

const PayCycleInsightsWarningSchema = z.object({
  type: z.enum(["NO_SHOW", "LATENESS", "OVERTIME"]),
  severity: z.enum(["danger", "warning", "success", "neutral"]),
  message: z.string(),
});

const PayCycleInsightsScheduleSchema = z.object({
  shiftTemplateId: z.string().nullable(),
  shiftName: z.string().nullable(),
  timezone: z.string(),
  payPeriodDayCount: z.number(),
  scheduledWorkingDayCount: z.number(),
  scheduledHours: z.number(),
});

const PayCycleInsightsPaySchema = z.object({
  wageSystem: z.string().nullable(),
  currency: z.string().nullable(),
  hourlyEquivalent: z.number(),
  hourlyEquivalentFormatted: z.string(),
  monthlySalary: z.number().nullable(),
  initialWeeklyHours: z.number().nullable(),
});

const PayCycleInsightsCostImpactSchema = z.object({
  estimatedScheduledCost: z.number(),
  estimatedScheduledCostFormatted: z.string(),
  actualEarnings: z.number(),
  regularEarnings: z.number(),
  overtimeEarnings: z.number(),
  holidayEarnings: z.number(),
  missedShiftValue: z.number(),
  missedShiftValueFormatted: z.string(),
  latenessCostExposure: z.number(),
  latenessCostExposureFormatted: z.string(),
  differenceFromSchedule: z.number(),
});

const PayCycleInsightsAttendanceSchema = z.object({
  scheduledShifts: z.number(),
  actualShifts: z.number(),
  completedShifts: z.number(),
  inProgressShifts: z.number(),
  noShowShifts: z.number(),
  lateShifts: z.number(),
  totalMinutesLate: z.number(),
  averageLateMinutes: z.number(),
  lateReportedCount: z.number(),
  absentReportedCount: z.number(),
  pendingActionCount: z.number(),
  punctualityRate: z.number(),
  workedVsScheduledRate: z.number(),
});

const PayCycleInsightsSchema = z.object({
  schedule: PayCycleInsightsScheduleSchema,
  pay: PayCycleInsightsPaySchema,
  costImpact: PayCycleInsightsCostImpactSchema,
  attendance: PayCycleInsightsAttendanceSchema,
  warnings: z.array(PayCycleInsightsWarningSchema),
});

// ============================================
// Bonus Zod Schema
// ============================================
const BonusTypeEnum = z.enum([
  "PERFORMANCE",
  "REFERRAL",
  "HOLIDAY",
  "COMMISSION",
  "SIGNING",
  "RETENTION",
  "CUSTOM",
]);

const BonusSchema = z.object({
  id: z.string(),
  payrollId: z.string(),
  employeeId: z.string(),
  type: BonusTypeEnum,
  name: z.string(),
  amount: z.number(),
  description: z.string().nullable().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// ============================================
// Deduction Zod Schema
// ============================================
const DeductionTypeEnum = z.enum([
  "UNIFORM",
  "EQUIPMENT",
  "ADVANCE",
  "GARNISHMENT",
  "PARKING",
  "MEAL",
  "CUSTOM",
]);

const DeductionSchema = z.object({
  id: z.string(),
  payrollId: z.string(),
  employeeId: z.string(),
  type: DeductionTypeEnum,
  name: z.string(),
  amount: z.number(),
  description: z.string().nullable().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// ============================================
// Disbursement Type Enum
// ============================================
const DisbursementTypeEnum = z.enum(["FULL", "PARTIAL"]);

// ============================================
// Previous Payment Schema (Single Payroll)
// ============================================
const PreviousPaymentSchema = z.object({
  id: z.string(),
  paymentDate: z.string().datetime(),
  status: z.string(),
  wageSystem: z.string(),
  hourlyWage: z.number().nullable(),
  monthlyWage: z.number().nullable(),
  disbursementType: DisbursementTypeEnum,
  partialAmount: z.number().nullable(),
  regularHours: z.number(),
  overtimeHours: z.number(),
  doubleTimeHours: z.number(),
  holidayHours: z.number(),
  regularPay: z.number(),
  overtimePay: z.number(),
  doubleTimePay: z.number(),
  grossPay: z.number(),
  totalBonuses: z.number(),
  totalDeductions: z.number(),
  netPay: z.number(),
  notes: z.string().nullable().optional(),
  payDateId: z.string(),
  employeeId: z.string(),
  bonuses: z.array(BonusSchema),
  deductions: z.array(DeductionSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// ============================================
// Payroll Status Schema
// ============================================
export const PayrollStatusSchema = z.object({
  totalEarnings: z.number(),
  totalEarningsFormatted: z.string(),
  totalPaidAmount: z.number(),
  totalPaidAmountFormatted: z.string(),
  remainingGrossPay: z.number(),
  remainingGrossPayFormatted: z.string(),
  isFullyPaid: z.boolean(),
  previousPayments: z.array(PreviousPaymentSchema),
});

// ============================================
// Type Inference
// ============================================
export type Bonus = z.infer<typeof BonusSchema>;
export type Deduction = z.infer<typeof DeductionSchema>;
export type PreviousPayment = z.infer<typeof PreviousPaymentSchema>;
export type PayrollStatus = z.infer<typeof PayrollStatusSchema>;

// Main response schema
export const PayCycleResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.object({
    payDateDetails: PayDateDetailsSchema,
    shift: z.array(PayDateActualShiftSchema),
    summary: SummarySchema,
    payrollStatus: PayrollStatusSchema,
    insights: PayCycleInsightsSchema,
    calculationBreakdown: CalculationBreakdownSchema,
  }),
});

// TypeScript Types
export type PayDateActualShift = z.infer<typeof PayDateActualShiftSchema>;
export type SummarySchema = z.infer<typeof SummarySchema>;
export type PayCycleResponse = z.infer<typeof PayCycleResponseSchema>;
export type CalendarPayCycleBreak = z.infer<typeof PayDateBreakSchema>;
export type ShiftEditRequest = z.infer<typeof ShiftEditRequestSchema>;
export type ShiftEditBreakDispute = z.infer<typeof ShiftEditBreakDisputeSchema>;

// Utility function to parse the response
export function parseShiftResponse(data: unknown): PayCycleResponse {
  return PayCycleResponseSchema.parse(data);
}

export type PayCycleInsights = z.infer<typeof PayCycleInsightsSchema>;
export type PayCycleInsightsAttendance = z.infer<
  typeof PayCycleInsightsAttendanceSchema
>;
export type PayCycleInsightsCostImpact = z.infer<
  typeof PayCycleInsightsCostImpactSchema
>;

// Calculation breakdown types
export type HourlyRate = z.infer<typeof HourlyRateSchema>;
export type HourlyRateConversionDetails = z.infer<
  typeof HourlyRateConversionDetailsSchema
>;
export type OvertimeCalculation = z.infer<typeof OvertimeCalculationSchema>;
export type OvertimeCalculationSteps = z.infer<
  typeof OvertimeCalculationStepsSchema
>;
export type OvertimeRates = z.infer<typeof OvertimeRatesSchema>;
export type SummaryBreakdown = z.infer<typeof SummaryBreakdownSchema>;
export type CalculationBreakdown = z.infer<typeof CalculationBreakdownSchema>;
