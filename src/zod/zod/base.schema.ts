import { z } from 'zod';
import { CurrencyConfigSchema } from '../schema/employee/employee-details/currency.schema';

export const StatusEnum = z.enum(['ACTIVE', 'INACTIVE']);

export const AccountType = z.enum(['BUSINESS', 'INDEPENDENT']);
export type AccountTypeEnum = z.infer<typeof AccountType>;

export const RoleEnum = z.enum(['OWNER', 'MANAGER', 'EMPLOYEE', 'SELFEMPLOYED']);
export type RoleEnum = z.infer<typeof RoleEnum>;

export const ManagerSchema = z.object({
  id: z.string(),
  isOwner: z.boolean(),
  isSelfEmployed: z.boolean(),
});

const CountrySchema = z.object({
  code: z.string(),

  name: z.string(),
});
export const BusinessSchema = z.object({
  id: z.string(),
  isCompleted: z.boolean(),
  logoUrl: z.string().url().optional().nullable(),
  businessName: z.string().nullable(),
  businessDescription: z.string().nullable(),
  registrationNo: z.string().nullable(),
  dateOfRegistration: z.union([z.string().datetime({ offset: true }), z.date()]).nullable(),
  // currencyCode: CurrencyConfigSchema,
  // country: CountrySchema,
  currencyLockedAt: z.union([z.string().datetime({ offset: true }), z.date()]).nullable(),
});

const ProfileSchema = z.object({
  id: z.string(),
  userId: z.string(),
  profileName: z.string(),

  isEmployee: z.boolean(),
  emergencyContactName: z.string().nullable(),
  emergencyContactPhone: z.string().nullable(),
  emergencyContactRelation: z.string().nullable(),
  profileRole: RoleEnum,
  profileStatus: StatusEnum,
  profileImage: z.string().nullable().optional(),
});

const ProfileEmployeeSchema = z.object({
  id: z.string(),
});

export const UserSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  isBusiness: z.boolean(),
  accountType: AccountType,
  status: StatusEnum,
});

export const OnboardingStateSchema = z.object({
  id: z.string(),
  profileId: z.string(),

  setupBannerDismissedAt: z.string().datetime({ offset: true }).nullable(),
});

export const VerifyAuthSchema = z.object({
  user: UserSchema,
  business: BusinessSchema.nullable(),
  manager: ManagerSchema.nullable(),
  profile: ProfileSchema,
  employee: ProfileEmployeeSchema,
  onboardingState: OnboardingStateSchema.nullable(),
});

export const TokenPayloadSchema = z.object({
  userId: z.string(),
  selectedProfileId: z.string().optional(),
});

export type TokenPayload = z.infer<typeof TokenPayloadSchema>;
export type VerifyAuthResponse = z.infer<typeof VerifyAuthSchema>;
export type OnboardingState = z.infer<typeof OnboardingStateSchema>;

export type UserResponse = z.infer<typeof UserSchema>;
export type Profile = z.infer<typeof ProfileSchema>;

export const LoginResponseDataSchema = z.object({
  token: TokenPayloadSchema,
  refreshToken: z.string(),
  data: VerifyAuthSchema,
  message: z.string().optional().nullable(),
  code: z.string().optional().nullable(),
});

export type LoginResponse = z.infer<typeof LoginResponseDataSchema>;
