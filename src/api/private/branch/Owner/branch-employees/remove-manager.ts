// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// export const removeManager: RequestHandler = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const currentProfileId = req.profileId;
//     // const managerId = req.params['managerId'];
//     const managerId = safeParam(req.params['managerId']);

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

//     // Use transaction to ensure data consistency
//     const result = await prisma.$transaction(async (tx) => {
//       // First, get the manager to remove with profileId
//       const managerToRemove = await tx.branchManager.findUnique({
//         where: { id: managerId },
//         select: {
//           id: true,
//           profileId: true,
//           isOwner: true,
//           managerStatus: true,
//         },
//       });

//       if (!managerToRemove) {
//         throw new Error('Manager not found');
//       }

//       if (managerToRemove.isOwner) {
//         throw new Error('Cannot remove an owner');
//       }

//       if (managerToRemove.managerStatus !== 'ACTIVE') {
//         throw new Error('Manager is not active');
//       }

//       // Remove manager (deactivate)
//       const removedManager = await tx.branchManager.update({
//         where: { id: managerId },
//         data: {
//           managerStatus: 'DEACTIVATED',
//           canceledOn: new Date(),
//         },
//       });

//       // Find the role to update (from manager to employee)
//       const roleToUpdate = await tx.profile.findUnique({
//         where: { id: managerToRemove.profileId },
//       });

//       if (!roleToUpdate) {
//         throw new Error('Manager role not found for this profile');
//       }

//       // Update role from manager (2) to employee (3)
//       const updatedRole = await tx.profile.update({
//         where: { id: roleToUpdate.id },
//         data: {
//           profileRole: 'EMPLOYEE', // Employee role ID
//         },
//       });

//       return {
//         removedManager,
//         updatedRole,
//       };
//     });

//     const response = {
//       success: true,
//       message: 'Manager removed successfully',
//       data: {
//         managerId: result.removedManager.id,
//         profileId: result.removedManager.profileId,
//       },
//     };

//     res.status(200).json(response);
//     return;
//   } catch (error) {
//     console.error('❌ Error removing manager:', error);

//     if (error instanceof Error) {
//       if (error.message === 'Manager not found') {
//         res.status(404).json({
//           success: false,
//           message: 'Manager not found',
//         });
//         return;
//       }
//       if (error.message === 'Cannot remove an owner') {
//         res.status(403).json({
//           success: false,
//           message: 'Cannot remove an owner',
//         });
//         return;
//       }
//       if (error.message === 'Manager is not active') {
//         res.status(400).json({
//           success: false,
//           message: 'Manager is not active',
//         });
//         return;
//       }
//       if (error.message === 'Manager role not found for this profile') {
//         res.status(404).json({
//           success: false,
//           message: 'Manager role not found for this profile',
//         });
//         return;
//       }
//     }

//     res.status(500).json({
//       success: false,
//       message: 'Failed to remove manager!',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };
