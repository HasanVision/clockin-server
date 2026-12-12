import { z } from 'zod';
import { CurrencyEnum } from './compensation.schema';

export const CurrencyConfigSchema = z.object({
 
  code: CurrencyEnum,
  symbol: z.string(),
  name: z.string(),
  precision: z.number().int().default(2),
  locale: z.string(),
});

export type CurrencyConfig = z.infer<typeof CurrencyConfigSchema>;

export const GetCurrenciesResponseSchema = z.object({
  success: z.boolean(),
  data: z.array(CurrencyConfigSchema),
});

export type GetCurrenciesResponse = z.infer<typeof GetCurrenciesResponseSchema>;
