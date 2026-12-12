import { z } from 'zod';

/**
 * Single action inside a notification (e.g. a button)
 */
export const NotificationActionSchema = z.object({
  actionKey: z.string(), // e.g. "ACKNOWLEGDED"
  label: z.string(),
  url: z.string().optional(),
  type: z.enum(['BUTTON', 'LINK']),
  note: z.string().optional().nullable(),
});

export const NotificationMetadataSchema = z
  .object({
    reason: z.string().optional().nullable(),
    timestamp: z.string().datetime({ offset: true }).optional().nullable(),
    actionType: z.string().nullable().optional(),
    employeeId: z.string().optional().nullable(),

    employeeName: z.string().optional().nullable(),
    shiftTemplateDayId: z.string().optional().nullable(),
    estimatedArrivalTime: z
      .string()
      .datetime({ offset: true })
      .optional()
      .nullable(),
    token: z.string().optional().nullable(),
    businessName: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
  })
  .passthrough() // ✅ keeps extra fields like businessName, email, token
  .catchall(z.any());

export const NotificationSchema = z.object({
  id: z.string().cuid().or(z.string()),
  type: z.enum(['INFO', 'WARNING', 'REMINDER']),
  channel: z.enum(['EMAIL', 'SMS', 'PUSH', 'WEB']),
  token: z.string(),
  createdAt: z.string().datetime({ offset: true }),
  readAt: z.string().datetime({ offset: true }).nullable().optional(),
  senderId: z.string().optional().nullable(),
  actions: z.array(NotificationActionSchema).optional().default([]),
  message: z
    .object({
      title: z.string(),
      body: z.string(),
    })
    .nullable()
    .optional(),
  metadata: NotificationMetadataSchema.optional().nullable(),
});

export const GetUserNotificationsSchema = z.array(NotificationSchema);

export type NotificationAction = z.infer<typeof NotificationActionSchema>;

export type Notification = z.infer<typeof NotificationSchema>;
export type GetUserNotifications = z.infer<typeof GetUserNotificationsSchema>;
