// // libs/notification-core/src/lib/services/notification.service.ts

// import { getPrisma } from 'src/db/prisma.service';
// import { NotificationFactory } from './notification.factory';
// import { BaseNotificationPayload } from './notification.types';

// interface SendNotificationOptions {
//   senderUserId: string;
//   token: string;
// }

// export class NotificationService {
//   constructor(private factory: NotificationFactory) {}

//   async sendNotification<TPayload extends BaseNotificationPayload>(
//     notificationType: string,
//     payload: TPayload,
//     options: SendNotificationOptions,
//   ): Promise<string> {
//     try {
//       const prisma = await getPrisma();
//       const [notificationData, recipientUserIds] = await Promise.all([
//         this.factory.createNotification(notificationType, payload),
//         this.factory.getRecipients(notificationType, payload),
//       ]);

//       if (recipientUserIds.length === 0) {
//         console.warn(`No recipients found for notification type: ${notificationType}`);
//         return 'no_recipients';
//       }

//       const notification = await prisma.$transaction(async (tx) => {
//         // Create the notification
//         const notificationRecord = await tx.notification.create({
//           data: {
//             type: notificationData.type,
//             channel: notificationData.channel,
//             metadata: notificationData.metadata,
//             // actions: notificationData.actions,
//           },
//         });

//         // Create recipients
//         await tx.notificationRecipient.createMany({
//           data: recipientUserIds.map((recipientId) => ({
//             notificationId: notificationRecord.id,
//             senderId: options.senderUserId,
//             recipientId: recipientId,
//             token: options.token,
//           })),
//         });

//         return notificationRecord;
//       });

//       return notification.id;
//     } catch (error) {
//       console.error(`Failed to send notification ${notificationType}:`, error);
//       throw error;
//     }
//   }

//   async sendBulkNotifications<TPayload extends BaseNotificationPayload>(
//     notificationType: string,
//     payloads: TPayload[],
//     options: SendNotificationOptions,
//   ): Promise<string[]> {
//     const results = await Promise.allSettled(
//       payloads.map((payload) => this.sendNotification(notificationType, payload, options)),
//     );

//     return results.map((result) => (result.status === 'fulfilled' ? result.value : 'failed'));
//   }
// }
