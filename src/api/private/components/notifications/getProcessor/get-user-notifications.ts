import type { RequestHandler } from 'express';
import { db } from '../../../../../prisma/db'; // ✅ Added direct db import (adjust ../ if depth differs)

import { notificationProcessor } from './message-generator-setup';
import { GetUserNotificationsSchema } from '../../../../../zod';
import type { Locale } from './shift-attendance.generator';

export const getUserNewNotifications: RequestHandler = async (req, res) => {
  try {
    const userId = req.userId;
    const locale = req.locale as Locale;
    const timezone = req.timezone;

    if (!userId) {
      return res.status(400).json({ message: 'User ID required' });
    }

    const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
    const userLocale = locale;
    // const userLocale = user?.language as Locale;
    const effectiveLocale = supportedLocales.includes(userLocale) ? userLocale : 'en';

    // ✅ Prisma 8: PascalCase model, fluent .where(), .include() with callback + .select(), .orderBy(), terminal .all()
    const userNewNotifications = await db.orm.public.NotificationRecipient
      .where({
        recipientId: userId,
        readAt: null,
      })
      .include('notification', (n) =>
        n.select('id', '_type', 'channel', 'actions', 'createdAt', 'metadata'),
      )
      .orderBy((r) => r.createdAt.desc())
      .all();

    // Process all notifications dynamically
    const formattedNotifications = await Promise.all(
      userNewNotifications.map(async (recipient) => {
        const notificationData = {
          ...recipient.notification,
          senderId: recipient.senderId,
          token: recipient.token,
          readAt: recipient.readAt,
          createdAt: recipient.notification?.createdAt,
        };

        return await notificationProcessor.processNotification(
          notificationData,
          effectiveLocale,
          timezone,
        );
      }),
    );

    // Validate response format
    const validation = GetUserNotificationsSchema.safeParse(formattedNotifications);

    if (!validation.success) {
      console.error('Invalid notification format:', validation.error);
      return res.status(500).json({
        message: 'Invalid notification data format',
        error: validation.error,
      });
    }

    return res.status(200).json(validation.data);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return res.status(500).json({
      message: 'Failed to fetch notifications',
      error: process.env['NODE_ENV'] === 'development' ? error : undefined,
    });
  }
};