// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// export const assignManager: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const currentProfileId = req.profileId;
//     // const employeeProfileId = req.params['profileId'];
//     const employeeProfileId = safeParam(req.params['branchId']);
//     const { branchId } = req.body;

//     if (!currentProfileId) {
//       res.status(401).json({
//         success: false,
//         message: 'User not authenticated',
//       });
//       return;
//     }

//     if (!employeeProfileId) {
//       res.status(400).json({
//         success: false,
//         message: 'Profile ID is required',
//       });
//       return;
//     }

//     if (!branchId) {
//       res.status(400).json({
//         success: false,
//         message: 'Branch ID is required',
//       });
//       return;
//     }

//     // Verify owner
//     const verifyOwner = await prisma.branchManager.findFirst({
//       where: {
//         profileId: currentProfileId,
//         isOwner: true,
//         managerStatus: 'ACTIVE',
//       },
//     });

//     if (!verifyOwner) {
//       console.warn('⚠️ No active owner found for profile:', currentProfileId);
//       res.status(403).json({
//         success: false,
//         message: 'You are not authorized to remove a manager.',
//       });
//       return;
//     }

//     await prisma.branchManager.create({
//       data: {
//         managerStatus: 'ACTIVE',
//         profileId: employeeProfileId,
//         isOwner: false,
//         branchId,
//         isSelfEmployed: false,
//       },
//     });

//     await prisma.profile.update({
//       where: { id: employeeProfileId },
//       data: { profileRole: 'MANAGER' },
//     });

//     const response = {
//       success: true,
//       message: 'Manager removed successfully',
//     };

//     res.status(200).json(response);
//     return;
//   } catch (error) {
//     console.error('❌ Error removing manager:', error);
//     res.status(500).json({ message: 'Failed to remove manager!', error });
//   }
// };
