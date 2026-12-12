import { z } from 'zod';

export const BranchListSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().nullable().optional(),
});

export type BranchList = z.infer<typeof BranchListSchema>;

export const BranchListApiResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string().optional().nullable(),

  status: z.enum([
    'ACTIVE',
    'INACTIVE',
    'MAINTENANCE',
    'ARCHIVED',
    'CLOSED',
  ]),

  activeEmployeeCount: z.number(),

  isOwner: z.boolean().optional(),
  managerStatus: z.enum(['ACTIVE', 'DEACTIVATED']).optional(),
  description: z.string().nullable().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type BranchListApiResponse = z.infer<
  typeof BranchListApiResponseSchema
>;

export const BranchListApiSchema = z.array(BranchListApiResponseSchema);