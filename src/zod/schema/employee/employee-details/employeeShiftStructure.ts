import { z } from 'zod';

export const ShiftSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  profileId: z.string(),
  shiftName: z.string(),
  description: z.string(),
  isActive: z.boolean(),
  createdAt: z.string().datetime(), // or z.string() if not enforcing ISO format
  updatedAt: z.string().datetime(),
  userId: z.string(),
});

export const EmployeeShiftDataSchema = z.object({
  id: z.string(),
  employeeId: z.string(),
  shiftTemplateId: z.string(),
  isActive: z.boolean(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  effectiveDate: z.string().datetime(),
  shiftTemplate: ShiftSchema,
});

export const EmployeeShiftResponseSchema = z.object({
  success: z.literal(true),
  data: EmployeeShiftDataSchema.nullable(),
  message: z.string(),
});
export type EmployeeShiftResponse = z.infer<typeof EmployeeShiftResponseSchema>;
