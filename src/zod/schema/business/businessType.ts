import { z } from 'zod';

export const BusinessTypeSchema = z.object({
  id: z.string().cuid(),
  name: z.string(),
  description: z.string(),
  liabilityDescription: z.string(),
  taxationDescription: z.string(),
});

// Type for response
export type BusinessTypeResponse = z.infer<typeof BusinessTypeSchema>;

export const UpdateBusinessTypeResponseSchema = z.object({
  id: z.string().cuid(),
  businessId: z.string(),
  businessTypeId: z.string(),
  businessType: BusinessTypeSchema,
});

export type UpdateBusinessTypeResponse = z.infer<
  typeof UpdateBusinessTypeResponseSchema
>;

export const CurrentBusinessTypeSchema = z.object({
  businessType: BusinessTypeSchema,
});

export type CurrentBusinessType = z.infer<typeof CurrentBusinessTypeSchema>;
