// import { Request, RequestHandler, Response } from 'express';
// import { generateMagicOTBToken } from './generateTokens/generateVerificationToken.js';

// import { getPrisma } from 'src/db/prisma.service';
// import { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator.js';
// import { sendMagicLinkEmail } from '../mail/auth/sendMagicLinkEmail.js';

// export const resendVerificationHandler: RequestHandler = async (req: Request, res: Response) => {
//   const { email } = req.body;
//   const locale = req.locale as Locale;
//   const prisma = await getPrisma();

//   try {
//     const userEmail = await prisma.userEmail.findUnique({
//       where: { email },
//       select: { userId: true, verifiedAt: true },
//     });

//     if (!userEmail) {
//       res.status(404).json({ message: 'userEmail not found' });
//       return;
//     }

//     if (userEmail.verifiedAt !== null) {
//       res.status(400).json({ message: 'Email is already verified' });
//       return;
//     }

//     const verificationToken = await generateMagicOTBToken(userEmail.userId, email);

//     if (verificationToken && verificationToken.token) {
//       await sendMagicLinkEmail(email, verificationToken.token, locale);
//       res.status(200).json({ message: 'Verification email resent successfully' });
//     } else {
//       throw new Error('Failed to generate verification token');
//     }
//   } catch (error) {
//     console.error('Error resending verification email:', error);
//     res.status(500).json({
//       message: 'Failed to resend verification email. Please try again later.',
//     });
//   }
// };
