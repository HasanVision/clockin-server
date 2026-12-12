// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { GetShiftsListResponseSchema } from '../../../zod';

// export const getShiftsList: RequestHandler = async (req, res): Promise<void> => {
//   const profileId = req.profileId;

//   try {
//     const prisma = await getPrisma();
//     const managedShifts = await prisma.profile.findUnique({
//       where: { id: profileId },
//       select: {
//         managedBranches: {
//           where: { managerStatus: 'ACTIVE', profileId },
//           select: {
//             branch: {
//               select: {
//                 id: true,
//                 name: true,
//                 business_shifts: {
//                   where: { isActive: true },
//                   select: {
//                     id: true,
//                     shiftName: true,
//                     description: true,
//                     isActive: true,

//                     createdAt: true,
//                     updatedAt: true,
//                     employeeShiftTemplate: {
//                       where: { isActive: true },
//                       select: { employeeId: true },
//                     },
//                     shiftTemplatedays: {
//                       where: { isActive: true },
//                       select: { id: true },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });

//     const allShifts =
//       managedShifts?.managedBranches?.flatMap((branchManager) =>
//         branchManager.branch.business_shifts.map((shift) => ({
//           id: shift.id,
//           shiftName: shift.shiftName,
//           description: shift.description,
//           isActive: shift.isActive,

//           activeEmployeeCount: shift.employeeShiftTemplate.length,
//           daysCount: shift.shiftTemplatedays.length,
//           branch: {
//             id: branchManager.branch.id,
//             name: branchManager.branch.name,
//           },
//           createdAt: shift.createdAt,
//           updatedAt: shift.updatedAt,
//         })),
//       ) || [];

//     const response = {
//       message: 'Shifts retrieved successfully',
//       data: allShifts,
//     };

//     const validation = GetShiftsListResponseSchema.safeParse(response);

//     if (!validation.success) {
//       console.error('❌ Response validation failed:', validation.error);
//       res.status(500).json({
//         message: 'Invalid response format',
//         error: validation.error,
//       });
//       return;
//     }

//     res.status(200).json(response);
//   } catch (error) {
//     console.error('[API] ❌ Error fetching shifts:', error);
//     res.status(500).json({
//       message: 'Failed to fetch shifts.',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };
