import type { RequestHandler, Request, Response } from 'express';
import { db } from '../../../../../prisma/db'; // ⚠️ adjust ../ depth to match actual location

// In your notifications API
export const dismissNotification: RequestHandler = async (req: Request, res: Response) => {
  const { notificationId } = req.body;
  const userId = req.userId;

  try {
    // ✅ Prisma 8: PascalCase model, fluent .where() → .updateAndCount()
    // ✅ No `data` wrapper — fields passed directly
    await db.orm.public.NotificationRecipient
      .where({
        notificationId,
        recipientId: userId,
      })
      .updateAndCount({
        readAt: new Date(),
        actionTaken: 'DISMISSED',
      });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error dismissing notification:', error);
    res.status(500).json({ error: 'Failed to dismiss notification' });
  }
};