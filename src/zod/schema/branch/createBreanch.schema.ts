import { z } from 'zod';

export const CreateBranchSchema = z.object({
  name: z.string().max(255),
  code: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  businessId: z.string(),
  isPrimary: z.boolean().optional(),
});

export type CreateBranchSchema = z.infer<typeof CreateBranchSchema>;
