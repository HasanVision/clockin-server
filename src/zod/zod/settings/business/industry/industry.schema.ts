import { z } from 'zod';

export const IndustrySchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const IndustryListSchema = z.array(IndustrySchema);

export type IndustryList = z.infer<typeof IndustryListSchema>;
export type Industry = z.infer<typeof IndustrySchema>;
