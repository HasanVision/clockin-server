// import crypto from 'crypto';
// import { getPrisma } from 'src/db/prisma.service';
// export async function generateUniqueProfileName(
//   firstName: string,
//   lastName: string,
// ): Promise<string> {
//   const formattedFirst = firstName.toLowerCase().replace(/\s+/g, '');
//   const formattedLast = lastName.toLowerCase().replace(/\s+/g, '');
//   const prisma = await getPrisma();

//   let profileName = '';
//   let isUnique = false;
//   let attempts = 0;
//   const MAX_ATTEMPTS = 10;

//   while (!isUnique && attempts < MAX_ATTEMPTS) {
//     const randomNum = crypto.randomInt(1000, 9999);
//     profileName = `${formattedFirst}-${formattedLast}-${randomNum}`;

//     const existingProfile = await prisma.user.findUnique({
//       where: { profileName },
//     });

//     if (!existingProfile) {
//       isUnique = true;
//     }

//     attempts++;
//   }

//   if (!isUnique) {
//     throw new Error('Failed to generate a unique profile name after multiple attempts.');
//   }

//   return profileName;
// }
