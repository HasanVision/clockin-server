// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { z } from 'zod';
// import { safeParam } from '../../../../express-helpers';

// // Define local validation schema
// const WeekendUpdateSchema = z.object({
//   weekDayId: z.string().min(1, 'weekDayId is required'),
//   isWeekend: z.boolean(),
// });

// const UpdateWeekendRequestSchema = z.object({
//   updates: z.array(WeekendUpdateSchema).min(1, 'At least one update is required'),
// });

// export const updateWeekend: RequestHandler = async (req, res) => {
//   const logPrefix = `[updateWeekend][${new Date().toISOString()}]`;

//   try {
//     const prisma = await getPrisma();
//     const branchId = safeParam(req.params['branchId']);

//     const { updates } = req.body;

//     // --- Basic validation ---
//     if (!branchId) {
//       console.warn(`${logPrefix} ⚠️ branchId not provided in params`);
//       return res.status(400).json({ message: 'branchId parameter is required' });
//     }

//     // Validate request body
//     const validationResult = UpdateWeekendRequestSchema.safeParse(req.body);
//     if (!validationResult.success) {
//       console.warn(`${logPrefix} ⚠️ Invalid request body:`, validationResult.error);
//       return res.status(400).json({
//         message: 'Invalid request body',
//         errors: validationResult.error,
//       });
//     }

//     const validatedUpdates = validationResult.data.updates;

//     // Use transaction for atomic operations
//     const result = await prisma.$transaction(async (tx) => {
//       // Check if branch exists
//       const branch = await tx.branch.findUnique({
//         where: { id: branchId },
//         select: { id: true, name: true },
//       });

//       if (!branch) {
//         throw new Error('Branch not found');
//       }

//       const processed = [];
//       for (const update of validatedUpdates) {
//         const { weekDayId, isWeekend } = update;

//         // Get weekday details
//         const weekday = await tx.weekday.findUnique({
//           where: { id: weekDayId },
//           select: { id: true, name: true },
//         });

//         if (!weekday) {
//           console.warn(`${logPrefix} ⚠️ Weekday not found, skipping:`, weekDayId);
//           continue;
//         }

//         // Upsert the record
//         const result = await tx.branchWeekend.upsert({
//           where: {
//             branchId_weekDayId: {
//               branchId,
//               weekDayId,
//             },
//           },
//           update: {
//             isWeekend,
//             dayName: weekday.name,
//           },
//           create: {
//             branchId,
//             weekDayId,
//             dayName: weekday.name,
//             isWeekend,
//           },
//         });

//         processed.push(result);
//       }

//       // Fetch all updated records
//       const allBranchWeekends = await tx.branchWeekend.findMany({
//         where: { branchId },
//         include: {
//           weekDay: {
//             select: { id: true, name: true },
//           },
//         },
//         orderBy: { weekDayId: 'asc' },
//       });

//       return { processed, allBranchWeekends };
//     });

//     return res.status(200).json({
//       success: true,
//       message: 'Weekend schedule updated successfully',
//       data: result.allBranchWeekends,
//       updated: result.processed.length,
//     });
//   } catch (error) {
//     console.error(`${logPrefix} ❌ Error updating branch weekends:`, error);
//     return res.status(500).json({
//       success: false,
//       message: 'Failed to update branch weekends!',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };
