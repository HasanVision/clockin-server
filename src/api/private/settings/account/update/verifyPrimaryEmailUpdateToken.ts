// import { RequestHandler } from 'express';

// import { getPrisma } from 'src/db/prisma.service';

// export const verifyPrimaryEmailUpdateToken: RequestHandler = async (req, res) => {
//   const { token } = req.body;
//   const userId = req.userId;
//   const prisma = await getPrisma();
//   if (!token) {
//     console.error('Missing token or userId:', { token, userId });
//     res.status(400).json({ message: 'Token and profile are required' });
//     return;
//   }

//   try {
//     // Find the token record
//     const tokenRecord = await prisma.busToken.findFirst({
//       where: {
//         userId,
//         token,
//         tokenType: 'PRIMARY_EMAIL_UPDATE_VERIFICATION',
//       },
//     });

//     // Check if token exists and is not expired
//     if (!tokenRecord || new Date(tokenRecord.expiresAt) < new Date()) {
//       res.status(400).json({ message: 'Invalid or expired token' });
//       return;
//     }

//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//     });

//     if (!user) {
//       console.error('user not found for ID:', userId);
//       res.status(404).json({ message: 'user not found' });
//       return;
//     }

//     const updatedEmail = await prisma.userEmail.update({
//       where: { id: userId },
//       data: {
//         email: tokenRecord.email,
//         verifiedAt: new Date(),
//         type: 'PRIMARY',
//       },
//       select: { email: true, type: true, verifiedAt: true },
//     });

//     await prisma.busToken.delete({
//       where: { id: tokenRecord.id },
//     });

//     // TODO: USE PATCH FOR UPDATES
//     // TODO: CREATE PASSWORDS TABLE

//     res.status(200).json({
//       success: true,
//       email: updatedEmail,
//       message: 'Primary email updated successfully.',
//     });
//   } catch (error) {
//     console.error('Error verifying primary email update token:', error);
//     res.status(500).json({ message: 'Server error during verification', error });
//   }
// };
