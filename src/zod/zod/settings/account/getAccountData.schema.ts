import { z } from 'zod';

/* --- small building blocks --- */
// simple logo item (flexible: id, url, alt)
export const LogoSchema = z.object({
  url: z.string().url().optional(),
});

export const EmailTypeEnum = z.enum(['PRIMARY', 'RECOVERY']);
export type EmailType = z.infer<typeof EmailTypeEnum>;

export enum EmailTypeEnumValue {
  PRIMARY = 'PRIMARY',
  RECOVERY = 'RECOVERY',
}

// UserEmail schema
export const UserEmailSchema = z.object({
  userId: z.string(),
  email: z.string().email(),
  type: EmailTypeEnum,
  verifiedAt: z.string().nullable().optional(), // ISO date string or null
});

// TS type
export type UserEmail = z.infer<typeof UserEmailSchema>;

// industry entry

/* --- business info --- */
export const BusinessInfoSchema = z.object({
  businessName: z.string().nullable().optional(), // null in your sample
  businessDescription: z.string().nullable().optional(), // null in your sample
  businessLogo: z.array(LogoSchema).default([]), // empty array allowed
  createdAt: z.string().datetime(), // ISO datetime string
  dateOfRegistration: z.string().nullable().optional(),
  isActive: z.boolean(),
  isSelfEmployed: z.boolean(),
  registrationNo: z.string().nullable().optional(),
});

/* --- user info --- */
export const UserInfoSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  emails: z.array(UserEmailSchema),
});

/* --- top-level response --- */
export const AccountResponseSchema = z.object({
  businessInfo: BusinessInfoSchema,
  userInfo: UserInfoSchema,
});
export type Logo = z.infer<typeof LogoSchema>;

export type BusinessInfo = z.infer<typeof BusinessInfoSchema>;
export type UserInfo = z.infer<typeof UserInfoSchema>;
export type SettingsResponse = z.infer<typeof AccountResponseSchema>;
