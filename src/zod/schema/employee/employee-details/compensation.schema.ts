import { z } from 'zod';
import { CompensationCycleEnum } from '../employee.schema';
import { CurrencyEnum } from 'src/zod/enumMetaData/enums';

export const WageSystemEnum = z.enum(['HOURLY', 'SALARY']);

export type WageSystem = z.infer<typeof WageSystemEnum>;

const payDateSchema = z.object({
  id: z.string(),
  employeeId: z.string(),

  payrollId: z.string().nullable(),
  processed: z.boolean(),
  processedDate: z.string().datetime().nullable(),
  endsOn: z.string().datetime(),
  startsOn: z.string().datetime(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const payScheduleSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable(),

  compensationCycle: CompensationCycleEnum,
  frequency: z.number(),
  paymentDay: z.number().nullable(),
  customPattern: z.string().nullable(),
  branchId: z.string(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

const payDataSchema = z.object({
  id: z.string(),
  hourlyWage: z.number().nullable(),
  initialWeeklyHours: z.number().nullable(),
  monthlySalaray: z.number().nullable(),
formattedHourlyWage: z.string(),
status: z.string(),
  currencyEnum: CurrencyEnum,
  wageSystem: WageSystemEnum,
   _calculationBreakdown: z.object({
    source: z.string(),
    hourlyRate: z.number(),
    hourlyRateFormatted: z.string(),
    explanation: z.string(),
  }),
});

export const compensationDataResponseSchema = z.object({
  success: z.boolean(),
  data: z
    .object({
      payData: payDataSchema,
      payDates: z.array(payDateSchema),
    })
    .nullable(),
  message: z.string(),
});

export type PayDate = z.infer<typeof payDateSchema>;
export type PaySchedule = z.infer<typeof payScheduleSchema>;
export type CompensationDataResponse = z.infer<
  typeof compensationDataResponseSchema
>;

///////////////////

export const LocalizedMessageSchema = z.object({
  title: z.string(),
  body: z.string(),
});

export const LocalizationInfoSchema = z.object({
  locale: z.string(),
  
  issues: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        originalIndex: z.number(),
      })
    )
    .optional(),
});

export const ValidationIssueSchema = z.object({
  type: z.enum(['GAP', 'OVERLAP', 'ZERO_DURATION', 'DATE_ORDER']),
  message: z.string(),
  localizedMessage: LocalizedMessageSchema.optional(), // Add this line
  period: z.union([z.number(), z.string()]), // e.g., 2 or 'N/A'
  details: z.object({
    expected: z.string().datetime().optional(),
    actual: z.string().datetime().optional(),
    durationDays: z.number().optional(),
  }),
});

export const ValidationDataSchema = z.object({
  valid: z.boolean(),
  issueCount: z.number(),
  summary: z.string(),
  localizedSummary: LocalizedMessageSchema.optional(), // Add this line
  issues: z.array(ValidationIssueSchema),
  severity: z.enum(['ERROR', 'WARNING', 'INFO']),
  employeeId: z.string().nullable().optional(),
  periodCount: z.number(),
  dateRange: z.object({
    start: z.string().datetime(),
    end: z.string().datetime(),
    durationDays: z.number(),
  }),
  localization: LocalizationInfoSchema.optional(), // Add this line
});

export const ValidationMetadataSchema = z.object({
  validatedAt: z.string().datetime(),
  wageSystem: WageSystemEnum,
  activePeriods: z.number(),
  locale: z.string().optional(), // Add this line
 
});

export const ValidationResponseSchema = z.object({
  success: z.boolean(),
  data: ValidationDataSchema,
  metadata: ValidationMetadataSchema,
});

// ---- Types ----
export type ValidationResponse = z.infer<typeof ValidationResponseSchema>;
export type ValidationData = z.infer<typeof ValidationDataSchema>;
export type ValidationIssue = z.infer<typeof ValidationIssueSchema>;
export type LocalizedMessage = z.infer<typeof LocalizedMessageSchema>;
export type LocalizationInfo = z.infer<typeof LocalizationInfoSchema>;
