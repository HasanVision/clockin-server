import { z } from 'zod';
import { CurrencyConfigSchema } from '../employee/employee-details/currency.schema';
import { CurrencyEnum } from '../employee/employee-details/compensation.schema';

// Individual Country Schema
export const CountrySchema = z.object({
  id: z.string().cuid(),
  code: z.string(), // ISO code (e.g., "US", "CA")
  name: z.string(),
  currency: CurrencyEnum,
  isActive: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  currencyConfig: CurrencyConfigSchema,
});

// Country List Response Schema
export const CountryListResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    countries: z.array(CountrySchema),
  }),
});

// TypeScript types inferred from schemas
export type CurrencyConfig = z.infer<typeof CurrencyConfigSchema>;
export type Country = z.infer<typeof CountrySchema>;
export type CountryListResponse = z.infer<typeof CountryListResponseSchema>;
