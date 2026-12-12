import { z } from 'zod';

export const EmploymentStatusSchema = z.object({
  id: z.number(),
  status: z.string(),
  description: z.string(),
});
export type EmploymentStatus = z.infer<typeof EmploymentStatusSchema>;

const employmentStatusData = z.object({
  id: z.string(),
  employeeId: z.string(),
  employmentStatusId: z.number(),
  employmentType: EmploymentStatusSchema,
  createdAt: z.string().datetime(),
  branchId: z.string(),
  isActive: z.boolean(),
  startOn: z.date(),
  endBy: z.date().nullable(),
  reason: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
  
  updatedAt: z.date(),
});

export const employmentStatusDataResponseSchema = z.object({
  success: z.boolean().nullable(),
  data: z
    .object({
      employmentStatusData,
      EmploymentStatusSchema,
    })
    .nullable(),
  message: z.string(),
});

export type EmploymentStatusDataResponse = z.infer<
  typeof employmentStatusDataResponseSchema
>;

export const employmentStatusUpdateSchema = z.object({
  employmentStatusId: z.number(),
  reason: z.string(),
});
export type EmploymentStatusUpdateInput = z.infer<
  typeof employmentStatusUpdateSchema
>;
