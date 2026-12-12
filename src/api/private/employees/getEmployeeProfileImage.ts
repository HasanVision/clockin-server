// import { getPrisma } from 'src/db/prisma.service';

// export async function getEmployeeProfileImage(profileId: string) {
//   try {
//     const prisma = await getPrisma();
//     const profile = await prisma.profile.findUnique({
//       where: { id: profileId },
//       include: { profileImage: { select: { url: true, isActive: true } } },
//     });

//     if (!profile) {
//       console.warn('⚠️ No profile found with ID:', profileId);
//       console.groupEnd();
//       return null;
//     }

//     if (!profile.profileImage || profile.profileImage.length === 0) {
//       // console.warn('⚠️ Profile has no associated images');

//       return null;
//     }

//     const activeImage = profile.profileImage.find((image) => image.isActive);

//     if (activeImage) {
//       return activeImage;
//     }

//     const fallbackImage = profile.profileImage[0];

//     return fallbackImage;
//   } catch (error) {
//     console.error('❌ Error fetching profile image:', error);
//     console.groupEnd();
//     throw error;
//   }
// }
