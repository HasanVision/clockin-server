// src/schema/user.schema.ts
import { z } from 'zod';
import { UserInfoSchema } from './getAccountData.schema';

/**
 * Request payload for update-name (matches your controller)
 * note: your controller used `firstname` / `lastname` (lowercase)
 */
export const UpdateNamePayloadSchema = z.object({
  firstname: z.string().min(1, 'First name is required'),
  lastname: z.string().min(1, 'Last name is required'),
});

/** Response for update-name (success shape) */
export const UpdateNameResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  user: UserInfoSchema,
});

/** Optional: error response shape */
export const ErrorResponseSchema = z.object({
  success: z.literal(false),
  message: z.string(),
  error: z.string().optional(),
});

/** TypeScript types inferred from Zod */
export type UpdateNamePayload = z.infer<typeof UpdateNamePayloadSchema>;
export type UpdateNameResponse = z.infer<typeof UpdateNameResponseSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;
