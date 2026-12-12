import { z } from 'zod';

// --- Enums ---
export const AcknowledgementStatusEnum = z.enum(['PENDING', 'ACKNOWLEDGED']);
export type AcknowledgementStatus = z.infer<typeof AcknowledgementStatusEnum>;

export const AttendanceActionEnum = z.enum(['LATE', 'ABSENCE']);
export type AttendanceAction = z.infer<typeof AttendanceActionEnum>;

export const ShiftAttendanceActionSchema = z.object({
  id: z.string().cuid(),
  employeeId: z.string(),
  managerNote: z.string().nullable(),
  acknowledgedAt: z.date().nullable(),
  estimatedArrivalTime: z.coerce.date().nullable(),
  note: z.string(),
  shiftTemplateDayId: z.string(),
  acknowledgementStatus: AcknowledgementStatusEnum,
  createdAt: z.date().nullable(),
  attendanceAction: AttendanceActionEnum,
});

export const CreateAttendenceActionResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: ShiftAttendanceActionSchema,
});

export type CreateShiftAttendanceActionResponse = z.infer<
  typeof CreateAttendenceActionResponseSchema
>;

export type ShiftAttendanceAction = z.infer<typeof ShiftAttendanceActionSchema>;

export const AttendenceActionResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.array(ShiftAttendanceActionSchema),
});
export type AttendenceActionResponseArray = z.infer<
  typeof AttendenceActionResponseSchema
>;

///////////////////////////////////

export const CreateShiftAttendanceActionSchema = z.object({
  shiftTemplateDayId: z.string().cuid(),
  estimatedArrivalTime: z.coerce.date().optional().nullable(),
  timestamp: z.string().datetime(),
  note: z.string().min(1, 'Note is required'),
  attendanceAction: AttendanceActionEnum,
});

export const AcknowledgeActionSchema = z.object({
  managerNote: z.string().optional().nullable(),
});
export type CreateShiftAttendanceAction = z.infer<
  typeof CreateShiftAttendanceActionSchema
>;
export type AcknowledgeAction = z.infer<typeof AcknowledgeActionSchema>;
