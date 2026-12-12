import { z } from 'zod';
import { BranchSchema } from '../branch/branch.schema';

export const EmploymentTypeEnum = z.enum([
  'FULLTIME',
  'PARTTIME',
  'APPRENTICE',
  'INTERNSHIP',
  'TEMPORARY',
  'CASUAL',
  'SEASONAL',
  'VOLUNTEER',
  'ON_CALL',
]);

export type EmploymentType = z.infer<typeof EmploymentTypeEnum>;

export const CompensationCycleEnum = z.enum([
  'WEEKLY',
  'BIWEEKLY',
  'MONTHLY',
  'CUSTOM',
]);

export type CompensationCycle = z.infer<typeof CompensationCycleEnum>;

export const InviteEmployeeSchema = z.object({
  email: z.string().email({ message: 'Invalid email format' }),
  branchId: z.number().int().positive({ message: 'Invalid branch ID' }),
});

export type InviteEmployeeInput = z.infer<typeof InviteEmployeeSchema>;

export const BulkInviteEmployeeSchema = z.object({
  emails: z
    .array(z.string().email({ message: 'Invalid email format' }))
    .min(1, { message: 'At least one email is required' })
    .max(50, { message: 'Cannot invite more than 50 employees at once' }),
  branchId: z.string(),
});

// Define EmploymentStatusSchema
const EmploymentStatusSchema = z.object({
  id: z.number(),
  status: z.string(),
  description: z.string(),
});

export type EmploymentStatus = z.infer<typeof EmploymentStatusSchema>;
export type EmployeeEmploymentStatus = z.infer<
  typeof EmployeeEmploymentStatusSchema
>;

const EmployeeEmploymentStatusSchema = z.object({
  id: z.string(),
  status: z.string(),
  description: z.string(),
  branchId: z.string(),
  employmentStatusId: z.number(),
  createdAt: z.date(),
  employmentStatus: EmploymentStatusSchema,
});

export type BulkInviteEmployeeInput = z.infer<typeof BulkInviteEmployeeSchema>;

export const EmployeeProfileImageSchema = z.object({
  url: z.string(),
  isActive: z.boolean(),
});
export type Employee = z.infer<typeof EmployeeSchema>;

export const EmployeeSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  profileId: z.string(),
  position: z.string().nullable(),
  department: z.string().nullable(),
  jobTitle: z.string().nullable(),
  employemntTypeId: z.string().nullable(),

  compensationCycle: CompensationCycleEnum.nullable(),
  workEmail: z.string().nullable(),
  workPhone: z.string().nullable(),
  extension: z.string().nullable(),
  employmentNo: z.string().nullable(),
  branch: BranchSchema,
  hireDate: z.date(),

  createdAt: z.date(),
  updatedAt: z.date(),
  status: z.object({
    id: z.string(),
    status: z.string(),
  }),
  profileImageUrl: EmployeeProfileImageSchema.nullable(),
});

// Schema for an API response containing an employee
export const EmployeeResponseSchema = z.object({
  success: z.boolean(),
  data: EmployeeSchema,
});

// Schema for creating a new employee
export const CreateEmployeeSchema = z.object({
  email: z.string().email(),
  branchId: z.string(),
});

// Export types inferred from schemas
// export type RoleType = z.infer<typeof RoleTypeSchema>;

export type EmployeeResponse = z.infer<typeof EmployeeResponseSchema>;
export type CreateEmployee = z.infer<typeof CreateEmployeeSchema>;

export const EmployeeInvitationSchema = z.object({
  branchId: z.string(),
  email: z.string().email(),
  createdAt: z.string().datetime(),
  expiresAt: z.string().datetime(),
  status: z.string(),
});

// Define the API response schema
export const EmployeeInvitationResponseSchema = z.object({
  message: z.string(),
  data: z.array(EmployeeInvitationSchema), // The actual array of invitations
});

// Infer TypeScript types from the schema
export type EmployeeInvitation = z.infer<typeof EmployeeInvitationSchema>;
export type EmployeeInvitationResponse = z.infer<
  typeof EmployeeInvitationResponseSchema
>;

export interface EmployeeStatusResponse {
  id: string;
  status: string;
  description: string | null;
  createdAt: Date;
}

export const UpdateEmployeeSchema = z.object({
  employmentNo: z.string().optional().nullable(),
  position: z.string().optional().nullable(),
  department: z.string().optional().nullable(),
  jobTitle: z.string().optional().nullable(),
  employmentType: z.string().optional().nullable(),
  workEmail: z.string().email().optional().nullable(),
  workPhone: z.string().optional().nullable(),
  extension: z.string().optional().nullable(),
});
