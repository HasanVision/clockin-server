// import crypto from 'crypto';
// import { db } from '../../../prisma/db';

// export const generateUpdatePrimaryEmailVToken = async (
//   userId: string,
//   email: string,
// ): Promise<string> => {
//   try {
//     const token = crypto.randomInt(100_000, 1_000_000).toString();
//     const expires = new Date(Date.now() + 3600 * 1000); // 1 hour

//     const existingToken = await db.orm.public.BusToken
//       .where({ userId, tokenType: 'PRIMARY_EMAIL_UPDATE_VERIFICATION' })
//       .first();

//     if (existingToken) {
//       await db.orm.public.BusToken
//         .where({ id: existingToken.id })
//         .delete();
//     }

//     const newToken = await db.orm.public.BusToken.create({
//       email,
//       userId,
//       token,
//       expiresAt: expires,
//       tokenType: 'PRIMARY_EMAIL_UPDATE_VERIFICATION',
//     });

//     return newToken.token;
//   } catch (error) {
//     console.error('Error generating update primary email verification token:', error);
//     throw new Error('Failed to generate update primary email verification token');
//   }
// };