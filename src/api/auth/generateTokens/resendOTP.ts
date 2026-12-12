// import type { RequestHandler } from 'express';
// import { db } from '../../../prisma/db';
// import { generateMagicOTBToken } from './generateVerificationToken';
// import { sendMagicLinkEmail } from '../../mail/auth/sendMagicLinkEmail';

// export const resendOtp: RequestHandler = async (req, res) => {
//   const { email, locale } = req.body;

//   if (!email) {
//     return res.status(400).json({
//       success: false,
//       message: 'Email is required',
//     });
//   }

//   try {
//     // findUnique on a unique field → .first({ email })
//     const profile = await db.orm.public.UserEmail
//       .first({ email });

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: 'Email not found',
//       });
//     }

//     const token = await generateMagicOTBToken(profile.userId, email);
//     await sendMagicLinkEmail(email, token.token, locale);

//     return res.status(200).json({
//       success: true,
//       message: 'New OTP sent successfully',
//       email,
//       cooldown: 60,
//     });
//   } catch (error) {
//     console.error('Resend OTP error:', error);
//     return res.status(500).json({
//       success: false,
//       message: 'Failed to resend OTP',
//     });
//   }
// };