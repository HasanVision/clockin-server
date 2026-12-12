import { z } from 'zod';

export const ProfileUpdateSchema = z
  .object({
    profileName: z.string().min(2).max(50).optional(),

    // Emergency contact fields — optional
    emergencyContactName: z.string().max(100).nullable().optional(),

    // Optional phone number but validated if provided
    emergencyContactPhone: z
      .string()
      .regex(/^\+?\d{7,}$/, 'Invalid phone number')
      .nullable()
      .optional(),

    emergencyContactRelation: z.string().max(100).nullable().optional(),
  })
  .strict();

// Type:
export type ProfileUpdate = z.infer<typeof ProfileUpdateSchema>;
