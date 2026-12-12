import { z } from 'zod';

const RoleType = z.object({
  id: z.number(),
  assignedAt: z.string().datetime(),
  roleId: z.number(),
  profileId: z.string(),
});

// Profile schema
const ProfileSchema = z.object({
  profileName: z.string(),
  id: z.string(),
  profileStatus: z.enum(['ACTIVE', 'INACTIVE']),
});

// Branch employee = wrapper with profile
const BranchEmployeeSchema = z.object({
  profile: ProfileSchema,
  role: RoleType,
});

// Branch manager schema (based on your API response)
const BranchManagerSchema = z.object({
  id: z.string(),
  branchId: z.string(),
  profileId: z.string(),
  assignedAt: z.string().datetime(),
  isOwner: z.boolean(),
  managerStatus: z
    .enum(['ACTIVE', 'INACTIVE', 'PENDING', 'SUSPENDED', 'ON_LEAVE'])
    .optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  profile: ProfileSchema,
});

// ✅ Response schema
export const BranchEmployeesSuccessResponseSchema = z.object({
  success: z.literal(true),
  data: z.object({
    branchOwner: BranchManagerSchema,
    currentManagers: z.array(BranchManagerSchema),
    employees: z.array(BranchEmployeeSchema),
  }),
  count: z.number(),
  message: z.string(),
});

// ❌ Error schema (optional if you want to handle errors too)
export const BranchEmployeesErrorResponseSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  error: z.string().optional(),
});

// Combined
export const BranchEmployeesCombinedResponseSchema = z.union([
  BranchEmployeesSuccessResponseSchema,
  BranchEmployeesErrorResponseSchema,
]);

// Types
export type Profile = z.infer<typeof ProfileSchema>;
export type BranchEmployee = z.infer<typeof BranchEmployeeSchema>;
export type BranchManager = z.infer<typeof BranchManagerSchema>;
export type BranchEmployeeProfileResponse = z.infer<
  typeof BranchEmployeesSuccessResponseSchema
>;
export type BranchEmployeesErrorResponse = z.infer<
  typeof BranchEmployeesErrorResponseSchema
>;
export type BranchEmployeesResponse = z.infer<
  typeof BranchEmployeesCombinedResponseSchema
>;
