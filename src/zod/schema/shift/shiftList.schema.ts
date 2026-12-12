import { z } from 'zod';

const ShiftItemSchema = z.object({
  id: z.string(),
  shiftName: z.string(),
  description: z.string().nullable(),

  isActive: z.boolean(),

  activeEmployeeCount: z.number(),
  daysCount: z.number(),

  branch: z.object({
    id: z.string(),
    name: z.string(),
  }),

  createdAt: z.union([z.string().datetime(), z.date()]),
  updatedAt: z.union([z.string().datetime(), z.date()]),
});

export const GetShiftsListResponseSchema = z.object({
  message: z.string(),
  data: z.array(ShiftItemSchema),
});

export const ErrorResponseSchema = z.object({
  message: z.string(),
  error: z.unknown(),
});

export const ResponseSchema = z.union([
  GetShiftsListResponseSchema,
  ErrorResponseSchema,
]);

export type ShiftItem = z.infer<typeof ShiftItemSchema>;
export type GetShiftsListResponse = z.infer<typeof GetShiftsListResponseSchema>;
export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;