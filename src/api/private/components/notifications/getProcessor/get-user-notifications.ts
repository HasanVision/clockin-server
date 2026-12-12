// // apps/backend/src/api/notifications/get-user-notifications.ts

// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { notificationProcessor } from './message-generator-setup';
// import { Locale } from './shift-attendance.generator';
// import { GetUserNotificationsSchema } from '../../../../../zod';

// export const getUserNewNotifications: RequestHandler = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const locale = req.locale as Locale;
//     const timezone = req.timezone;
//     const prisma = await getPrisma();
//     if (!userId) {
//       return res.status(400).json({ message: 'User ID required' });
//     }

//     const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
//     const userLocale = locale;
//     // const userLocale = user?.language as Locale;
//     const effectiveLocale = supportedLocales.includes(userLocale) ? userLocale : 'en';

//     // Fetch notifications from database
//     const userNewNotifications = await prisma.notificationRecipient.findMany({
//       where: {
//         recipientId: userId,
//         readAt: null,
//       },
//       include: {
//         notification: {
//           select: {
//             id: true,
//             type: true,
//             channel: true,
//             actions: true,
//             createdAt: true,
//             metadata: true,
//           },
//         },
//       },
//       orderBy: {
//         createdAt: 'desc',
//       },
//     });

//     // Process all notifications dynamically
//     const formattedNotifications = await Promise.all(
//       userNewNotifications.map(async (recipient) => {
//         const notificationData = {
//           ...recipient.notification,
//           senderId: recipient.senderId,
//           token: recipient.token,
//           readAt: recipient.readAt,
//           createdAt: recipient.notification.createdAt,
//         };

//         return await notificationProcessor.processNotification(
//           notificationData,
//           effectiveLocale,
//           timezone,
//         );
//       }),
//     );

//     // Validate response format
//     const validation = GetUserNotificationsSchema.safeParse(formattedNotifications);

//     if (!validation.success) {
//       console.error('Invalid notification format:', validation.error);
//       return res.status(500).json({
//         message: 'Invalid notification data format',
//         error: validation.error,
//       });
//     }

//     return res.status(200).json(validation.data);
//   } catch (error) {
//     console.error('Error fetching notifications:', error);
//     return res.status(500).json({
//       message: 'Failed to fetch notifications',
//       error: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };
