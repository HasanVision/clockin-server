// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const fetchUserProfilesBasic: RequestHandler = async (req, res) => {
//   try {
//     // Auth is already verified by middleware - use the attached data
//     const userId = req.userId;
//     const profileId = req.profileId;
//     const prisma = await getPrisma();
//     const userProfiles = await prisma.profile.findMany({
//       where: {
//         userId,
//       },
//       take: 10,
//     });

//     const response = {
//       message: 'Profiles retrieved successfully',
//       userProfiles,
//       currentProfileId: profileId,
//     };

//     return res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ Error fetching profiles:', error);

//     return res.status(500).json({
//       message: 'Failed to fetch profiles',
//       error: process.env['NODE_ENV'] === 'development' ? error : undefined,
//     });
//   }
// };
