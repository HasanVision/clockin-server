// import {
//   BaseNotificationPayload,
//   NotificationData,
//   NotificationTemplate,
// } from './notification.types';

// export class NotificationFactory {
//   private templates: Map<string, NotificationTemplate<any, any>> = new Map();

//   register<TPayload extends BaseNotificationPayload>(
//     notificationType: string,
//     template: NotificationTemplate<TPayload>
//   ): void {
//     this.templates.set(notificationType, template);
//   }

//   async createNotification<TPayload extends BaseNotificationPayload>(
//     notificationType: string,
//     payload: TPayload
//   ): Promise<NotificationData> {
//     const template = this.templates.get(notificationType);

//     if (!template) {
//       throw new Error(
//         `No template registered for notification type: ${notificationType}`
//       );
//     }

//     return {
//       type: template.type,
//       channel: template.channel,
//       metadata: template.getMetadata(payload),
//       actions: template.getActions(payload),
//     };
//   }

//   async getRecipients<TPayload extends BaseNotificationPayload>(
//     notificationType: string,
//     payload: TPayload
//   ): Promise<string[]> {
//     const template = this.templates.get(notificationType);

//     if (!template) {
//       throw new Error(
//         `No template registered for notification type: ${notificationType}`
//       );
//     }

//     return await template.getRecipients(payload);
//   }

//   listRegisteredTypes(): string[] {
//     return Array.from(this.templates.keys());
//   }
// }
