// libs/notification-core/src/lib/types/notification.types.ts

export type NotificationChannel = 'WEB' | 'PUSH' | 'EMAIL';
export type NotificationType = 'INFO' | 'WARNING' | 'REMINDER';

export interface NotificationAction {
  label: string;
  type: 'BUTTON' | 'LINK';
  actionKey: string;
  url?: string;
}

export interface BaseNotificationPayload {
  senderUserId?: string;
  timestamp?: string;
  employeeName?: string;
}

// Generic notification data structure
export interface NotificationData<TMetadata = any> {
  type: NotificationType;
  channel: NotificationChannel;
  metadata: TMetadata;
  actions: NotificationAction[];
}

// Factory template interface
export interface NotificationTemplate<
  TPayload extends BaseNotificationPayload = BaseNotificationPayload,
  TMetadata = any
> {
  type: NotificationType;
  channel: NotificationChannel;
  getMetadata: (payload: TPayload) => TMetadata;
  getActions: (payload: TPayload) => NotificationAction[];
  getRecipients: (payload: TPayload) => Promise<string[]>; // user IDs
}
