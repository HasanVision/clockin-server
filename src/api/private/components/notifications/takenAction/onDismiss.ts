// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// // In your notifications API
// export const dismissNotification: RequestHandler = async (req: Request, res: Response) => {
//   const { notificationId } = req.body;
//   const userId = req.userId;

//   try {
//     const prisma = await getPrisma();
//     // Update your database - mark as dismissed/read
//     await prisma.notificationRecipient.updateMany({
//       where: {
//         notificationId,
//         recipientId: userId,
//       },
//       data: {
//         readAt: new Date(),
//         actionTaken: 'DISMISSED',
//       },
//     });

//     res.status(200).json({ success: true });
//   } catch (error) {
//     console.error('Error dismissing notification:', error);
//     res.status(500).json({ error: 'Failed to dismiss notification' });
//   }
// };
