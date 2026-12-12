// schemas/payroll.schemas.ts

import { z } from "zod";

// ============================================
// ENUM SCHEMAS (Defined explicitly)
// ============================================

export const WageSystemSchema = z.enum(["HOURLY", "SALARY"]);
export type WageSystem = z.infer<typeof WageSystemSchema>;

export const DisbursementTypeSchema = z.enum(["FULL", "PARTIAL"]);
export type DisbursementType = z.infer<typeof DisbursementTypeSchema>;

export const BonusTypeSchema = z.enum([
  "PERFORMANCE",
  "REFERRAL",
  "HOLIDAY",
  "COMMISSION",
  "SIGNING",
  "RETENTION",
  "CUSTOM",
]);
export type BonusType = z.infer<typeof BonusTypeSchema>;

export const DeductionTypeSchema = z.enum([
  "UNIFORM",
  "EQUIPMENT",
  "ADVANCE",
  "GARNISHMENT",
  "PARKING",
  "MEAL",
  "CUSTOM",
]);
export type DeductionType = z.infer<typeof DeductionTypeSchema>;

export const PayrollStatusSchema = z.enum([
  "DRAFT",
  "CALCULATED",
  "PROCESSED",
  "PAID",
  "CANCELLED",
]);
export type PayrollStatus = z.infer<typeof PayrollStatusSchema>;

// ============================================
// BONUS AND DEDUCTION SCHEMAS
// ============================================

export const PayrollBonusSchema = z.object({
  id: z.string(),
  type: BonusTypeSchema,
  name: z.string(),
  amount: z.number().nonnegative(),
  description: z.string().nullable(),
});

export type PayrollBonus = z.infer<typeof PayrollBonusSchema>;

export const PayrollDeductionSchema = z.object({
  id: z.string(),
  type: DeductionTypeSchema,
  name: z.string(),
  amount: z.number().nonnegative(),
  description: z.string().nullable(),
});

export type PayrollDeduction = z.infer<typeof PayrollDeductionSchema>;

// ============================================
// INPUT PAYROLL REQUEST SCHEMA
// ============================================

export const ProcessPayrollRequestSchema = z.object({
  paymentDate: z.string().or(z.date()),
  wageSystem: WageSystemSchema,
  hourlyWage: z.number().nullable(),
  monthlyWage: z.number().nullable(),
  regularHours: z.number().nonnegative(),
  overtimeHours: z.number().nonnegative(),
  doubleTimeHours: z.number().nonnegative(),
  holidayHours: z.number().nonnegative(),
  regularPay: z.number().nonnegative(),
  overtimePay: z.number().nonnegative(),
  doubleTimePay: z.number().nonnegative(),
  grossPay: z.number().nonnegative(),
  disbursementType: DisbursementTypeSchema,
  partialAmount: z.number().nullable(),
  netPay: z.number().nonnegative(),
  bonuses: z.array(
    z.object({
      type: BonusTypeSchema,
      name: z.string().min(1, "Bonus name is required"),
      amount: z.number().positive("Bonus amount must be greater than 0"),
      description: z.string().optional(),
    }),
  ),
  deductions: z.array(
    z.object({
      type: DeductionTypeSchema,
      name: z.string().min(1, "Deduction name is required"),
      amount: z.number().positive("Deduction amount must be greater than 0"),
      description: z.string().optional(),
    }),
  ),
  notes: z.string().optional(),
  payDateId: z.string(),
  employeeId: z.string(),
});

export type ProcessPayrollRequest = z.infer<typeof ProcessPayrollRequestSchema>;

// ============================================
// EMPLOYEE AND PAYDATE SCHEMAS
// ============================================

export const PayrollEmployeeSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export type PayrollEmployee = z.infer<typeof PayrollEmployeeSchema>;

export const PayrollPayDateSchema = z.object({
  id: z.string(),
  startsOn: z.date(),
  endsOn: z.date(),
  status: z.string(),
});

export type PayrollPayDate = z.infer<typeof PayrollPayDateSchema>;

// ============================================
// MAIN PAYROLL RESPONSE SCHEMAS
// ============================================

export const PayrollDataSchema = z.object({
  // Basic payroll info
  id: z.string(),
  paymentDate: z.date(),
  status: PayrollStatusSchema,
  wageSystem: WageSystemSchema,
  disbursementType: DisbursementTypeSchema,
  partialAmount: z.number().nullable(),

  // Earnings
  grossPay: z.number(),
  netPay: z.number(),
  totalBonuses: z.number(),
  totalDeductions: z.number(),

  // Hours breakdown
  regularHours: z.number(),
  overtimeHours: z.number(),
  doubleTimeHours: z.number(),
  holidayHours: z.number(),

  // Pay breakdown
  regularPay: z.number(),
  overtimePay: z.number(),
  doubleTimePay: z.number(),

  // Metadata
  notes: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),

  // Relations
  employee: PayrollEmployeeSchema,
  payDate: PayrollPayDateSchema,

  // Bonuses and deductions
  bonuses: z.array(PayrollBonusSchema),
  deductions: z.array(PayrollDeductionSchema),
});

export type PayrollData = z.infer<typeof PayrollDataSchema>;

export const ProcessPayrollResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  data: PayrollDataSchema,
});

export type ProcessPayrollResponse = z.infer<
  typeof ProcessPayrollResponseSchema
>;

// ============================================
// ERROR RESPONSE SCHEMAS
// ============================================

export const ProcessPayrollErrorResponseSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  error: z.string().optional(),
});

export type ProcessPayrollErrorResponse = z.infer<
  typeof ProcessPayrollErrorResponseSchema
>;

// ============================================
// UNION TYPE FOR API RESPONSE
// ============================================

export const ProcessPayrollApiResponseSchema = z.union([
  ProcessPayrollResponseSchema,
  ProcessPayrollErrorResponseSchema,
]);

export type ProcessPayrollApiResponse = z.infer<
  typeof ProcessPayrollApiResponseSchema
>;
