import { z } from 'zod';
import { CompensationCycleEnum } from '../employee.schema';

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



export const CountryCodeEnum = z.enum([
  'AE', 'AF', 'AO', 'AR', 'AT', 'AU', 'BD', 'BE', 'BF', 'BG', 'BH', 'BI', 'BJ', 'BM', 'BO', 'BR', 'BS', 'BW', 'BY', 'BZ',
  'CA', 'CF', 'CG', 'CH', 'CI', 'CL', 'CM', 'CN', 'CO', 'CR', 'CU', 'CY', 'CZ', 'DE', 'DJ', 'DK', 'DO', 'DZ', 'EC', 'EE',
  'EG', 'ER', 'ES', 'ET', 'FI', 'FJ', 'FM', 'FR', 'GA', 'GB', 'GE', 'GH', 'GN', 'GQ', 'GR', 'GT', 'GY', 'HK', 'HN', 'HR',
  'HT', 'HU', 'ID', 'IE', 'IL', 'IN', 'IQ', 'IR', 'IS', 'IT', 'JM', 'JO', 'JP', 'KE', 'KG', 'KH', 'KI', 'KR', 'KW', 'KZ',
  'LA', 'LB', 'LK', 'LS', 'LT', 'LU', 'LV', 'LY', 'MA', 'MD', 'MG', 'MH', 'MK', 'ML', 'MM', 'MN', 'MR', 'MT', 'MU', 'MW',
  'MX', 'MY', 'MZ', 'NA', 'NC', 'NE', 'NG', 'NI', 'NL', 'NO', 'NP', 'NZ', 'OM', 'PA', 'PE', 'PF', 'PG', 'PH', 'PK', 'PL',
  'PS', 'PT', 'PY', 'QA', 'RO', 'RS', 'RU', 'RW', 'SA', 'SB', 'SC', 'SD', 'SE', 'SG', 'SI', 'SK', 'SN', 'SR', 'SS', 'SV',
  'SY', 'SZ', 'TD', 'TG', 'TH', 'TJ', 'TM', 'TN', 'TO', 'TR', 'TT', 'TV', 'TW', 'TZ', 'UA', 'UG', 'US', 'UY', 'UZ', 'VE',
  'VN', 'VU', 'WS', 'YE', 'ZA', 'ZM', 'ZW'
]);

export type CountryCode = z.infer<typeof CountryCodeEnum>;
export const CurrencyEnum = z.enum([
  // Major Currencies
  'AED',
  'AUD',
  'CAD',
  'CHF',
  'BND',
  'CNY',
  'EUR',
  'BHD',
  'GBP',
  'INR',
  'JPY',
  'NZD',
  'RUB',
  'SEK',
  'SGD',
  'TRY',
  'USD',
  'ZAR',

  // North America
  'BBD',
  'BMD',
  'BSD',
  'BZD',
  'CRC',
  'CUP',
  'DOP',
  'GTQ',
  'HNL',
  'HTG',
  'JMD',
  'MXN',
  'NIO',
  'PAB',
  'TTD',
  'XCD',

  // South America
  'ARS',
  'BOB',
  'BRL',
  'CLP',
  'COP',
  'GYD',
  'PEN',
  'PYG',
  'SRD',
  'UYU',
  'VES',

  // Europe
  'ALL',
  'AMD',
  'AZN',
  'BGN',
  'BYN',
  'CZK',
  'DKK',
  'GEL',
  'HRK',
  'HUF',
  'ISK',
  'MDL',
  'MKD',
  'NOK',
  'PLN',
  'RON',
  'RSD',
  'UAH',

  // European Microstates
  'FOK',
  'GGP',
  'GIP',
  'IMP',
  'JEP',

  // Asia
  'AFN',
  'BDT',
  'BTN',
  'HKD',
  'IDR',
  'ILS',
  'IRR',
  'IQD',
  'JOD',
  'KGS',
  'KHR',
  'KRW',
  'KWD',
  'KZT',
  'LAK',
  'LBP',
  'LKR',
  'MMK',
  'MOP',
  'MVR',
  'MYR',
  'NPR',
  'OMR',
  'PHP',
  'PKR',
  'QAR',
  'SAR',
  'SYP',
  'THB',
  'TJS',
  'TMT',
  'TWD',
  'UZS',
  'VND',
  'YER',

  // Africa
  'AOA',
  'BIF',
  'BWP',
  'CVE',
  'DJF',
  'DZD',
  'EGP',
  'ERN',
  'ETB',
  'GHS',
  'GMD',
  'GNF',
  'KES',
  'KMF',
  'LRD',
  'LSL',
  'LYD',
  'MAD',
  'MGA',
  'MRU',
  'MUR',
  'MWK',
  'MZN',
  'NAD',
  'NGN',
  'RWF',
  'SCR',
  'SDG',
  'SOS',
  'SSP',
  'STN',
  'SZL',
  'TND',
  'TZS',
  'UGX',
  'XAF',
  'XOF',
  'ZMW',
  'ZWL',

  // Oceania
  'FJD',
  'KID',
  'PGK',
  'SBD',
  'TOP',
  'TVD',
  'VUV',
  'WST',
  'XPF',

  // Cryptocurrencies
  'BTC',
  'ETH',
  'USDT',

  // Special
  'XAG',
  'XAU',
  'XDR',
  'XPD',
  'XPT',
]);
export type CurrencyEnumType = z.infer<typeof CurrencyEnum>;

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
