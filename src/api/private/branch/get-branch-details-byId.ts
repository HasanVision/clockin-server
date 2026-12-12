// import { Request, RequestHandler, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { isBranchManager } from '../utils/manager';
// import { safeParam } from '../../express-helpers';

// /**
//  * ✅ Get a single branch by ID
//  * @route GET /branches/:branchId
//  */
// export const getBranchDetailsById: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const branchId = safeParam(req.params['branchId']);
//   const prisma = await getPrisma();
//   const profileId = req.profileId;

//   if (!branchId) {
//     console.warn('⚠️ Missing branchId in request.');
//     res.status(400).json({ message: 'Branch ID is required' });
//     return;
//   }

//   try {
//     const isManager = await isBranchManager(branchId, profileId);

//     if (!isManager) {
//       console.warn(`⛔ Access denied. Profile ${profileId} is not a manager of branch ${branchId}`);
//       res.status(403).json({
//         message: 'Access denied. You are not authorized to view this branch.',
//       });
//       return;
//     }

//     const branch = await prisma.branch.findUnique({
//       where: { id: branchId },
//       include: {
//         branchManagers: true,
//         employee: { include: { profile: true } },
//       },
//     });

//     if (!branch) {
//       console.warn(`❌ Branch not found (ID: ${branchId})`);
//       res.status(404).json({ message: 'Branch not found' });
//       return;
//     }

//     const response = {
//       success: true,
//       data: branch,
//       message: 'Branch updated successfully',
//     };

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('❌ Error fetching branch:', error);
//     res.status(500).json({ message: 'Failed to fetch branch.', error });
//   }
// };
