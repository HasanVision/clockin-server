// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { BranchListApiSchema } from '../../../../zod';

// export const fetchBranchesList: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const userId = req.userId;
//     const currentProfileId = req.profileId;
//     const prisma = await getPrisma();
//     const managedBranches = await prisma.profile.findUnique({
//       where: { id: currentProfileId },
//       select: {
//         managedBranches: {
//           where: { managerStatus: 'ACTIVE', profileId: currentProfileId },
//           select: {
//             branchId: true,
//             isOwner: true,
//             managerStatus: true,

//             branch: {
//               select: {
//                 id: true,
//                 name: true,
//                 description: true,
//                 branchaddress: true,
//                 status: true,
//                 createdAt: true,
//                 updatedAt: true,
//                 _count: {
//                   select: {
//                     employee: {
//                       where: { isActive: true },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });
//     if (!managedBranches) {
//       console.warn('⚠️ Missing managerId in request params');
//       res.status(400).json({ error: 'Invalid or missing managerId' });
//       return;
//     }

//     const branchesData = managedBranches.managedBranches.map((branchManager) => ({
//       id: branchManager.branchId,
//       name: branchManager.branch.name,
//       isOwner: branchManager.isOwner,
//       managerStatus: branchManager.managerStatus,
//       description: branchManager.branch.description,
//       createdAt: branchManager.branch.createdAt,
//       updatedAt: branchManager.branch.updatedAt,
//       status: branchManager.branch.status,

//       activeEmployeeCount: branchManager.branch._count.employee,
//     }));

//     const parsed = BranchListApiSchema.safeParse(branchesData);

//     res.status(200).json(parsed);
//     return;
//   } catch (error) {
//     console.error('❌ Error fetching branches:', error);
//     res.status(500).json({ message: 'Failed to fetch branches!', error });
//   }
// };
