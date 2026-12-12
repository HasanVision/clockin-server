import { z } from 'zod';
import { IndustrySchema } from './industry/industry.schema';

/* --- Schemas --- */

// Single industry entry

// Business object
export const BusinessInfoSchema = z.object({
  businessName: z.string().nullable().optional(),
  registrationNo: z.string().nullable().optional(),
  dateOfRegistration: z.string().nullable().optional(), // ISO date string or null
  businessDescription: z.string().nullable().optional(),
});

// Full response schema
export const GetBusinessResponseSchema = z.object({
  business: BusinessInfoSchema,
  industriesList: z.array(IndustrySchema),
});

/* --- Types --- */

export type BusinessInfo = z.infer<typeof BusinessInfoSchema>;
export type GetBusinessSettingsResponse = z.infer<
  typeof GetBusinessResponseSchema
>;
