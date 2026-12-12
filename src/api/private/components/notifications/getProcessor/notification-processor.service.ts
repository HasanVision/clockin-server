// import { Locale } from './shift-attendance.generator';

// export interface NotificationMetadata {
//   actionType?: string;
//   employeeName?: string;
//   estimatedArrivalTime?: string;
//   reason?: string;
//   token?: string;
//   businessName?: string;
//   email?: string;
//   managerName?: string;
//   originalAction?: string;
//   managerNote?: string;
//   shiftDate?: any;
//   changeReason?: string;
//   // Add other common metadata fields as needed
// }

// export interface ProcessedNotification {
//   id: string;
//   type: string;
//   channel: string;
//   senderId: string | null;
//   token: string | null;
//   message: {
//     title: string;
//     body: string;
//   };
//   metadata: NotificationMetadata;
//   actions: any[];
//   readAt: string | null;
//   createdAt: string;
// }

// export interface MessageGenerator {
//   generateMessage(
//     locale: Locale,
//     metadata: NotificationMetadata,
//     options?: { timezone?: string }
//   ): { title: string; body: string };
// }

// export class NotificationProcessor {
//   constructor(
//     private messageGenerators: Map<string, MessageGenerator> = new Map()
//   ) {}

//   registerMessageGenerator(
//     notificationType: string,
//     generator: MessageGenerator
//   ): void {
//     this.messageGenerators.set(notificationType, generator);
//   }

//   async processNotification(
//     notification: any,
//     locale: Locale,
//     timezone?: string
//   ): Promise<ProcessedNotification> {
//     const metadata = notification.metadata as NotificationMetadata;

//     // Determine notification type from metadata or fallback
//     const notificationType = metadata.actionType || 'DEFAULT';

//     // Get appropriate message generator
//     const generator =
//       this.messageGenerators.get(notificationType) ||
//       this.messageGenerators.get('DEFAULT');

//     if (!generator) {
//       throw new Error(
//         `No message generator found for notification type: ${notificationType}`
//       );
//     }

//     const message = generator.generateMessage(locale, metadata, { timezone });

//     return {
//       id: notification.id,
//       type: notification.type,
//       channel: notification.channel,
//       senderId: notification.senderId,
//       token: notification.token,
//       message,
//       metadata,
//       actions: this.normalizeActions(notification.actions),
//       readAt: notification.readAt ? notification.readAt.toISOString() : null,
//       createdAt: notification.createdAt.toISOString(),
//     };
//   }

//   private normalizeActions(actions: any): any[] {
//     if (!actions) return [];
//     return Array.isArray(actions)
//       ? actions
//       : JSON.parse(JSON.stringify(actions));
//   }
// }
