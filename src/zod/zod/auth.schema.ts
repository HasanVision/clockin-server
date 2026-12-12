import { z } from 'zod';

export const RegisterInputSchema = z.object({
  businessName: z.string().nullable().optional(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  password: z.string(),
  locale: z.string(),
});

// ✅ Type derived from schema
export type RegisterInput = z.infer<typeof RegisterInputSchema>;

export const RegisterInviteInputSchema = z.object({
  token: z.string(),
  businessName: z.string().nullable().optional(),
  firstName: z.string(),
  lastName: z.string(),
  password: z.string(),
  locale: z.string(),
});

// ✅ Type derived from schema
export type RegisterInviteInput = z.infer<typeof RegisterInviteInputSchema>;

export const RegisterBusinessInputSchema = z.object({
  businessName: z.string().nullable().optional(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  password: z.string(),
  locale: z.string(),
});

// ✅ Type derived from schema
export type RegisterBusinessInput = z.infer<typeof RegisterInputSchema>;

export const UserRegisteredResponseSchema = z.object({
  success: z.literal(true),
  message: z.string(),
  code: z.string().nullable().optional(),
});
export type UserRegisteredResponse = z.infer<
  typeof UserRegisteredResponseSchema
>;
