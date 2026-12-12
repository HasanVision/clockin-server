// import { db } from '../../../prisma/db';

// export const checkEmailVerified = async (email: string): Promise<boolean> => {
//   const profile = await db.orm.public.UserEmail
//     .where({ email })
//     .select('email', 'type', 'verifiedAt')
//     .first();

//   if (!profile) return false;

//   return !!profile.verifiedAt;
// };