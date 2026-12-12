// import crypto from 'crypto';
// import { db } from '../../../prisma/db';

// export const generateResetPasswordToken = async (email: string): Promise<string> => {
//   try {
//     const token = crypto.randomUUID();
//     const expires = new Date(Date.now() + 3600 * 1000); // 1-hour

//     const existingToken = await db.orm.public.BusToken
//       .where({ email, tokenType: 'RESET_PASSWORD_VERIFICATION' })
//       .first();

//     if (existingToken) {
//       await db.orm.public.BusToken
//         .whereUnique({ id: existingToken.id })
//         .delete();
//     }

//     const newResetToken = await db.orm.public.BusToken.create({
//       email,
//       token,
//       expiresAt: expires,
//       tokenType: 'RESET_PASSWORD_VERIFICATION',
//     });

//     return newResetToken.token;
//   } catch (error) {
//     console.error('Error generating reset password token:', error);
//     throw new Error('Failed to generate reset password token');
//   }
// };
