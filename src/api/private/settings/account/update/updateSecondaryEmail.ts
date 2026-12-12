// import { RequestHandler } from 'express';

// import { getPrisma } from 'src/db/prisma.service';
// import { sendRecoveryOTPEmailVerification } from '../../../../mail/auth/sendRecoveryOTPEmailVerification';
// import { Locale } from '../../../components/notifications/getProcessor/shift-attendance.generator';
// import { generateRecoveryEmailVToken } from '../../../../auth/generateTokens/generateSecondaryEmailVToken';

// export const UpdateRecoveryEmailApi: RequestHandler = async (req, res) => {
//   const { email } = req.body;
//   const userId = req.userId;
//   const locale = req.locale as Locale;
//   const prisma = await getPrisma();
//   if (!userId) {
//     console.warn('User or profile not authenticated');
//     res.status(401).json({ error: 'User or profile not authenticated' });
//     return;
//   }

//   try {
//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//     });

//     if (!user) {
//       res.status(404).json({ message: 'User not found.' });
//       return;
//     }

//     const existingUserEmail = await prisma.userEmail.findUnique({
//       where: {
//         email,
//       },
//     });

//     if (existingUserEmail) {
//       res.status(409).json({
//         success: false,
//         message: 'This email is already in use.', // English fallback
//         code: 'EMAIL_IN_USE',
//       });
//       return;
//     }

//     const tokenValue = await generateRecoveryEmailVToken(userId, email);

//     await sendRecoveryOTPEmailVerification(email, tokenValue, locale);

//     res.status(200).json({
//       success: true,
//       message: 'An email with OTP has been sent to you!',
//       verificationSent: true,
//     });
//   } catch (error) {
//     console.error('Error updating primary email:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error updating primary email.',
//       error: 'SERVER_ERROR',
//     });
//   }
// };
