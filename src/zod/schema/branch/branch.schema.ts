import { z } from 'zod';

export const BranchStatusSchema = z.enum([
  'ACTIVE',
  'INACTIVE',
  'MAINTENANCE',
  'CLOSED',
]);

export type BranchStatus = z.infer<typeof BranchStatusSchema>;

const BranchManagerSchema = z.object({
  branchId: z.string(),
  profileId: z.string(),
  assignedAt: z.date().default(new Date()),

  createdAt: z.date().default(new Date()),
  updatedAt: z.date(),
});

const BranchSchema = z.object({
  id: z.string(),
  name: z.string().max(255),
  code: z.string().nullable(),
  description: z.string().nullable(),
  isPrimary: z.boolean(),
  businessId: z.string(),
  website: z.string().nullable(),
  email: z.string().nullable(),
  registrationNumber: z.string().nullable(),
  businessHours: z.string().nullable(),
  status: BranchStatusSchema,
  phone: z.string().nullable(),
  taxId: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  address: z.any().optional().nullable(),
});

export const BranchBasicResponseSchema = z.object({
  success: z.boolean(),
  data: BranchSchema,
  message: z.string(),
});

type BranchBasicResponse = z.infer<typeof BranchBasicResponseSchema>;
// Infer TypeScript types
type BranchManager = z.infer<typeof BranchManagerSchema>;
type BranchBasic = z.infer<typeof BranchSchema>;
export { BranchManagerSchema, BranchSchema };
export type { BranchManager, BranchBasic, BranchBasicResponse };
