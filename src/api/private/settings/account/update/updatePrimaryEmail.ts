// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { Locale } from '../../../components/notifications/getProcessor/shift-attendance.generator';
// import { sendPrimaryOTPEmailVerification } from '../../../../mail/auth/sendPrimaryOTPEmailVerification';
// import { generateUpdatePrimaryEmailVToken } from '../../../../auth/generateTokens/generateUpdatePrimaryEmailToken';

// export const UpdatePrimaryEmailApi: RequestHandler = async (req, res) => {
//   const { email } = req.body;
//   const userId = req.userId;
//   const prisma = await getPrisma();
//   const locale = req.locale as Locale;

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
//     const tokenValue = await generateUpdatePrimaryEmailVToken(userId, email);

//     await sendPrimaryOTPEmailVerification(email, tokenValue, locale);

//     const response = {
//       success: true,
//       message: 'An email with OTP has been sent to you!',
//       verificationSent: true,
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('Error updating primary email:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error updating primary email.',
//       error: 'SERVER_ERROR',
//     });
//   }
// };
