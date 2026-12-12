// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { calculateShiftStatistics, getEmployeeCountForShift } from './utils/shiftEmployeeCount';
// import { CreateShiftBreakTemplate, CreateShiftDayTemplate } from '../../../zod';

// export const createShift: RequestHandler = async (req: Request, res: Response) => {
//   const shiftData = req.body;
//   const profileId = req.profileId;
//   const prisma = await getPrisma();
//   const locale = req.locale;

//   if (!shiftData.branchId) {
//     console.error('❌ Missing branchId in shift data');
//     res.status(400).json({
//       success: false,
//       message: 'Branch ID is required',
//     });
//     return;
//   }

//   if (!shiftData.shiftName) {
//     console.error('❌ Missing shiftName in shift data');
//     res.status(400).json({
//       success: false,
//       message: 'Shift name is required',
//     });
//     return;
//   }

//   try {
//     const createdShift = await prisma.$transaction(
//       async (tx) => {
//         // Get branch timezone first
//         const branch = await tx.branch.findUnique({
//           where: { id: shiftData.branchId },
//           select: {
//             timezone: {
//               select: { name: true },
//             },
//           },
//         });

//         const timezoneName = branch?.timezone?.name;

//         const shift = await tx.shiftTemplate.create({
//           data: {
//             branchId: shiftData.branchId,
//             shiftName: shiftData.shiftName,
//             description: shiftData.description || null,
//             isActive: shiftData.isActive ?? true, // Default to active if not specified
//             createdAt: new Date(),
//             updatedAt: new Date(),
//           },
//         });

//         const createdDayIds: string[] = [];

//         if (shiftData.shiftTemplatedays?.length > 0) {
//           // Process all days
//           await Promise.all(
//             shiftData.shiftTemplatedays.map(async (day: CreateShiftDayTemplate, index: number) => {
//               const existingDays = await tx.shiftDayTemplate.findMany({
//                 where: {
//                   shiftTemplateId: shift.id,
//                   weekdayId: day.weekdayId,
//                 },
//               });

//               const maxVersion =
//                 existingDays.length > 0 ? Math.max(...existingDays.map((d) => d.version ?? 1)) : 0;

//               const newVersion = maxVersion + 1;

//               // Create the shift day
//               const shiftDay = await tx.shiftDayTemplate.create({
//                 data: {
//                   shiftTemplateId: shift.id,
//                   startTime: day.startTime,
//                   endTime: day.endTime,
//                   weekdayId: day.weekdayId,
//                   version: newVersion,
//                   isActive: true,
//                 },
//               });

//               createdDayIds.push(shiftDay.id);

//               // Create breaks for this day
//               if (day.shiftTemplateBreaks?.length > 0) {
//                 await tx.shiftBreakTemplate.createMany({
//                   data: day.shiftTemplateBreaks.map(
//                     (brk: CreateShiftBreakTemplate, brkIndex: number) => {
//                       return {
//                         shiftDayTemplateId: shiftDay.id,
//                         name: brk.name || 'Break',
//                         startTime: brk.startTime,
//                         endTime: brk.endTime,
//                         isActive: true,
//                       };
//                     },
//                   ),
//                 });
//               }
//             }),
//           );
//         } else {
//           console.warn('⚠️ No shift days provided in the request');
//         }

//         // Fetch the complete shift with all relations
//         const completeShift = await tx.shiftTemplate.findUnique({
//           where: { id: shift.id },
//           include: {
//             shiftTemplatedays: {
//               where: { isActive: true },
//               include: {
//                 weekday: true,
//                 shiftTemplateBreaks: {
//                   where: { isActive: true },
//                 },
//               },
//             },
//           },
//         });

//         return completeShift;
//       },
//       {
//         maxWait: 10000, // Maximum time to wait for transaction to start
//         timeout: 30000, // Maximum time for transaction to complete
//       },
//     );

//     if (!createdShift) {
//       console.warn('⚠️ [createShift] Shift not found after creation!');
//       res.status(404).json({
//         success: false,
//         message: 'Shift not found after creation.',
//       });
//       return;
//     }

//     const employeeCount = await getEmployeeCountForShift(createdShift.id);

//     const statistics = calculateShiftStatistics(createdShift, employeeCount);

//     const response = {
//       success: true,
//       data: {
//         shift: createdShift,
//         statistics,
//       },
//       message: 'Shift created successfully',
//     };

//     return res.status(201).json(response);
//   } catch (error: unknown) {
//     console.error('❌ [createShift] Error in shift creation process:', error);

//     if (error instanceof Error) {
//       console.error('📋 Error details:', {
//         name: error.name,
//         message: error.message,
//         stack: error.stack,
//       });

//       // Check for specific Prisma errors
//       if (error.message.includes('Foreign key constraint failed')) {
//         console.error('🔑 Foreign key constraint failed - check branchId or weekdayId');
//         res.status(400).json({
//           success: false,
//           message: 'Invalid branch ID or weekday ID provided',
//         });
//         return;
//       } else if (error.message.includes('Unique constraint failed')) {
//         console.error('🔑 Unique constraint failed - duplicate shift name or other unique field');
//         res.status(409).json({
//           success: false,
//           message: 'A shift with this name already exists',
//         });
//         return;
//       } else if (error.message.includes('Invalid time')) {
//         console.error('⏰ Invalid time format - check startTime or endTime values');
//         res.status(400).json({
//           success: false,
//           message: 'Invalid time format provided',
//         });
//         return;
//       }
//     }

//     return res.status(500).json({
//       success: false,
//       message: 'Failed to create shift',
//       error:
//         process.env['NODE_ENV'] === 'development'
//           ? error instanceof Error
//             ? error.message
//             : 'Unknown error'
//           : undefined,
//     });
//   }
// };
