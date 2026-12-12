// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const verifyRecoveryEmailToken: RequestHandler = async (req: Request, res: Response) => {
//   const { token } = req.body;
//   const prisma = await getPrisma();
//   if (!token) {
//     console.warn('[RecoveryEmail] No token provided');
//     res.status(400).json({ message: 'Token is required' });
//     return;
//   }

//   try {
//     const tokenRecord = await prisma.busToken.findFirst({
//       where: { token, tokenType: 'SECONDARY_EMAIL_VERIFICATION' },
//     });

//     if (!tokenRecord) {
//       console.error('[RecoveryEmail] Token not found or invalid:', token);
//       res.status(400).json({ message: 'Invalid or expired token' });
//       return;
//     }

//     if (new Date(tokenRecord.expiresAt) < new Date()) {
//       console.error('[RecoveryEmail] Token expired:', tokenRecord.expiresAt);
//       res.status(400).json({ message: 'Invalid or expired token' });
//       return;
//     }

//     const email = tokenRecord.email;
//     const userId = tokenRecord.userId;

//     if (!email || !userId) {
//       console.error('[RecoveryEmail] Missing userId or email in token record:', tokenRecord);
//       res.status(400).json({ message: 'Invalid token record' });
//       return;
//     }

//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//     });

//     if (!user) {
//       console.error('[RecoveryEmail] User not found for ID:', userId);
//       res.status(404).json({ message: 'Profile not found' });
//       return;
//     }

//     const updatedRecoveryEmail = await prisma.userEmail.upsert({
//       where: {
//         // Option 1: Find by userId AND type (most logical)
//         userId_type: {
//           userId: userId,
//           type: 'RECOVERY',
//         },

//         // Option 2: Or find by email (if that's your preference)
//         // email: email
//       },
//       update: {
//         // If found, update these fields
//         email: email, // Update the email address
//         verifiedAt: new Date(), // Set verification timestamp
//       },
//       create: {
//         // If not found, create new record
//         userId: userId,
//         email: email,
//         type: 'RECOVERY',
//         verifiedAt: new Date(),
//       },
//     });

//     await prisma.busToken.delete({
//       where: { id: tokenRecord.id },
//     });

//     res.status(200).json({
//       success: true,
//       message: 'Recovery email updated successfully.',
//     });
//   } catch (error) {
//     console.error('[RecoveryEmail] Error verifying recovery email token:', error);
//     res.status(500).json({
//       message: 'Server error during verification',
//       error,
//     });
//   }
// };
