import { z } from 'zod';

export const IndustrySchema = z.object({
  id: z.string().cuid(),
  name: z.string(),
});

// Type for response
export type IndustryResponse = z.infer<typeof IndustrySchema>;

export const UpdateBusinessIndustryResponseSchema = z.object({
  id: z.string().cuid(),
  businessId: z.string(),
  industryId: z.string(),
  businessIndustry: IndustrySchema,
});

export type UpdateBusinessIndustryResponse = z.infer<
  typeof UpdateBusinessIndustryResponseSchema
>;

export const CurrentBusinessIndustrySchema = z.object({
  industry: IndustrySchema,
});

export type CurrentBusinessIndustry = z.infer<
  typeof CurrentBusinessIndustrySchema
>;
