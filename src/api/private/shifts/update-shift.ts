// import type { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// import { ShiftDataService } from './services/shift-data.service';
// import { Locale } from '../components/notifications/getProcessor/shift-attendance.generator';
// // import { ShiftEmployeeService } from "apps/youclockin/src/api/private/shifts/email/services/shift-employee.service";
// // import { sendShiftUpdateEmails } from "apps/youclockin/src/api/private/shifts/email/shift-update-email.service";
// import { Prisma } from '@prisma/client';
// import { BreakUpdateInput, DayUpdateInput } from '../../../zod';
// import { ShiftEmployeeService } from './email/services/shift-employee.service';
// import { sendShiftUpdateEmails } from './email/shift-update-email.service';

// // Helper function to normalize end time based on isEndNextDay flag
// function normalizeTimeForComparison(startTime: Date, endTime: Date, isEndNextDay: boolean): Date {
//   const normalizedEnd = new Date(endTime);

//   if (!isEndNextDay) {
//     // If not marked as overnight, ensure endTime is on the same calendar day as startTime
//     // This handles timezone shifts where UTC date might be different
//     const startDay = startTime.getDate();
//     const endDay = normalizedEnd.getDate();
//     const startMonth = startTime.getMonth();
//     const endMonth = normalizedEnd.getMonth();
//     const startYear = startTime.getFullYear();
//     const endYear = normalizedEnd.getFullYear();

//     // If end is on a different day than start (in local time) but flag says not overnight
//     if (
//       (endYear !== startYear || endMonth !== startMonth || endDay !== startDay) &&
//       normalizedEnd.getTime() > startTime.getTime()
//     ) {
//       // Subtract 24 hours to bring it to same day for comparison
//       normalizedEnd.setDate(normalizedEnd.getDate() - 1);
//     }
//   }

//   return normalizedEnd;
// }

// // Helper function to detect if a day has changed (with timezone normalization)
// function hasDayChanged(existingDay: any, newDayData: DayUpdateInput): boolean {
//   const existingStart = new Date(existingDay.startTime);
//   const existingEnd = new Date(existingDay.endTime);
//   const newStart = new Date(newDayData.startTime);
//   const newEnd = new Date(newDayData.endTime);

//   // Normalize end times based on isEndNextDay flag
//   const normalizedExistingEnd = normalizeTimeForComparison(
//     existingStart,
//     existingEnd,
//     existingDay.isEndNextDay,
//   );

//   const normalizedNewEnd = normalizeTimeForComparison(
//     newStart,
//     newEnd,
//     newDayData.isEndNextDay || false,
//   );

//   const startChanged = existingStart.getTime() !== newStart.getTime();
//   const endChanged = normalizedExistingEnd.getTime() !== normalizedNewEnd.getTime();
//   const flagChanged = existingDay.isEndNextDay !== (newDayData.isEndNextDay || false);

//   return startChanged || endChanged || flagChanged;
// }

// // Helper function to detect if breaks have changed (with timezone normalization)
// function haveBreaksChanged(existingBreaks: any[], newBreaks: BreakUpdateInput[]): boolean {
//   if (existingBreaks.length !== newBreaks.length) return true;

//   // Sort both arrays for consistent comparison
//   const sortedExisting = [...existingBreaks].sort(
//     (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
//   );
//   const sortedNew = [...newBreaks].sort(
//     (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
//   );

//   for (let i = 0; i < sortedExisting.length; i++) {
//     const existing = sortedExisting[i];
//     const newBreak = sortedNew[i];

//     const existingStart = new Date(existing.startTime);
//     const existingEnd = new Date(existing.endTime);
//     const newStart = new Date(newBreak.startTime);
//     const newEnd = new Date(newBreak.endTime);

//     // Normalize end times for breaks
//     const normalizedExistingEnd = normalizeTimeForComparison(
//       existingStart,
//       existingEnd,
//       existing.isEndNextDay || false,
//     );

//     const normalizedNewEnd = normalizeTimeForComparison(
//       newStart,
//       newEnd,
//       newBreak.isEndNextDay || false,
//     );

//     const nameChanged = existing.name !== (newBreak.name || 'Break');
//     const startChanged = existingStart.getTime() !== newStart.getTime();
//     const endChanged = normalizedExistingEnd.getTime() !== normalizedNewEnd.getTime();
//     const flagChanged = (existing.isEndNextDay || false) !== (newBreak.isEndNextDay || false);

//     if (nameChanged || startChanged || endChanged || flagChanged) {
//       return true;
//     }
//   }

//   return false;
// }

// export const updateShift: RequestHandler = async (req: Request, res: Response) => {
//   const update = req.body;
//   const shiftId = update?.id;
//   const locale = (req.locale as Locale) || 'en';
//   const prisma = await getPrisma();
//   if (!shiftId) {
//     console.error('❌ Invalid shift ID provided:', shiftId);
//     res.status(400).json({
//       success: false,
//       message: 'Invalid shift ID',
//     });
//     return;
//   }

//   if (!update || Object.keys(update).length === 0) {
//     console.warn('⚠️ Empty update data received');
//     res.status(400).json({
//       success: false,
//       message: 'No update data provided',
//     });
//     return;
//   }

//   try {
//     console.group('%c[SHIFT UPDATE TRANSACTION START]', 'color: #007bff; font-weight: bold;');

//     const updatedShift = await prisma.$transaction(
//       async (tx) => {
//         console.time('⏱ Transaction duration');
//         const newActiveDayIds: string[] = [];

//         console.time('📊 Fetch existing data');
//         const currentEmployees = await tx.employeeShiftTemplate.findMany({
//           where: { shiftTemplateId: shiftId, isActive: true },
//           include: { EmployeeShiftLocationSettings: true },
//         });

//         // Fetch all existing days and breaks in batch
//         const existingDays = await tx.shiftDayTemplate.findMany({
//           where: { shiftTemplateId: shiftId, isActive: true },
//           include: { shiftTemplateBreaks: true },
//         });

//         const existingDaysMap = new Map(existingDays.map((day) => [day.id, day]));
//         console.timeEnd('📊 Fetch existing data');

//         console.time('🔄 Update shift header');
//         const shift = await tx.shiftTemplate.update({
//           where: { id: shiftId },
//           data: {
//             shiftName: update.shiftName,
//             description: update.description,
//             isActive: update.isActive,
//             updatedAt: new Date(),
//           },
//         });
//         console.timeEnd('🔄 Update shift header');

//         // 🔁 Process only days that have changes
//         if (update.shiftTemplatedays?.length > 0) {
//           console.time('🔄 Process days');

//           // Filter days that need updates
//           const daysToUpdate = [];
//           const daysToCreate = [];

//           for (const day of update.shiftTemplatedays) {
//             const isNew = day.isNew || !day.id;

//             if (isNew) {
//               daysToCreate.push(day);
//             } else {
//               const existingDay = existingDaysMap.get(day.id);
//               if (!existingDay) {
//                 console.warn(`⚠️ Day ${day.id} not found, treating as new`);
//                 daysToCreate.push(day);
//               } else {
//                 const dayChanged = hasDayChanged(existingDay, day);
//                 const breaksChanged = haveBreaksChanged(
//                   existingDay.shiftTemplateBreaks || [],
//                   day.shiftTemplateBreaks || [],
//                 );

//                 if (dayChanged || breaksChanged) {
//                   daysToUpdate.push({ ...day, existingDay });
//                 } else {
//                   newActiveDayIds.push(existingDay.id);
//                 }
//               }
//             }
//           }

//           await Promise.all(
//             daysToUpdate.map(async (day) => {
//               const {
//                 startTime: startTimeDate,
//                 endTime: endTimeDate,
//                 isEndNextDay,
//                 existingDay,
//               } = day;

//               const newVersion = (existingDay.version || 1) + 1;

//               await tx.shiftDayTemplate.update({
//                 where: { id: existingDay.id },
//                 data: {
//                   isActive: false,
//                   archivedAt: new Date(),
//                 },
//               });

//               // Archive old breaks
//               await tx.shiftBreakTemplate.updateMany({
//                 where: {
//                   shiftDayTemplateId: existingDay.id,
//                   isActive: true,
//                 },
//                 data: {
//                   isActive: false,
//                   archivedAt: new Date(),
//                 },
//               });

//               // Create new version of day
//               const newDay = await tx.shiftDayTemplate.create({
//                 data: {
//                   shiftTemplateId: shift.id,
//                   weekdayId: existingDay.weekdayId,
//                   startTime: startTimeDate,
//                   endTime: endTimeDate,
//                   isEndNextDay: isEndNextDay || false,
//                   version: newVersion,
//                   isActive: true,
//                 },
//               });

//               newActiveDayIds.push(newDay.id);

//               // Create new breaks if any
//               if (day.shiftTemplateBreaks?.length > 0) {
//                 await tx.shiftBreakTemplate.createMany({
//                   data: day.shiftTemplateBreaks.map((br: BreakUpdateInput) => ({
//                     shiftDayTemplateId: newDay.id,
//                     startTime: br.startTime,
//                     endTime: br.endTime,
//                     name: br.name || 'Break',
//                     isEndNextDay: br.isEndNextDay || false,
//                     isActive: true,
//                   })),
//                 });
//               }
//             }),
//           );

//           // Process new days
//           await Promise.all(
//             daysToCreate.map(async (day) => {
//               const { startTime: startTimeDate, endTime: endTimeDate, isEndNextDay } = day;

//               // Get the latest version for this weekday if any exists
//               const existingVersions = await tx.shiftDayTemplate.findMany({
//                 where: {
//                   shiftTemplateId: shift.id,
//                   weekdayId: day.weekdayId,
//                 },
//                 select: { version: true },
//               });

//               const maxVersion =
//                 existingVersions.length > 0
//                   ? Math.max(...existingVersions.map((v) => v.version ?? 0))
//                   : 0;
//               const newVersion = maxVersion + 1;

//               const newDay = await tx.shiftDayTemplate.create({
//                 data: {
//                   shiftTemplateId: shift.id,
//                   startTime: startTimeDate,
//                   endTime: endTimeDate,
//                   weekdayId: day.weekdayId,
//                   isEndNextDay: isEndNextDay || false,
//                   version: newVersion,
//                   isActive: true,
//                 },
//               });

//               newActiveDayIds.push(newDay.id);

//               // Create breaks for new day
//               if (day.shiftTemplateBreaks?.length > 0) {
//                 await tx.shiftBreakTemplate.createMany({
//                   data: day.shiftTemplateBreaks.map((br: BreakUpdateInput) => ({
//                     shiftDayTemplateId: newDay.id,
//                     startTime: br.startTime,
//                     endTime: br.endTime,
//                     name: br.name || 'Break',
//                     isEndNextDay: br.isEndNextDay || false,
//                     isActive: true,
//                   })),
//                 });
//               }
//             }),
//           );

//           console.timeEnd('🔄 Process days');
//         }

//         // 🗃 Archive removed days
//         if (newActiveDayIds.length > 0) {
//           console.time('🗃 Archive removed days');
//           const allActiveDays = await tx.shiftDayTemplate.findMany({
//             where: { shiftTemplateId: shift.id, isActive: true },
//           });

//           const removedDays = allActiveDays.filter((day) => !newActiveDayIds.includes(day.id));

//           if (removedDays.length > 0) {
//             const removedDayIds = removedDays.map((d) => d.id);
//             const removedWeekdayIds = removedDays.map((d) => d.weekdayId);

//             // Clean EmployeeShiftLocation for removed weekdays
//             if (currentEmployees.length > 0) {
//               await Promise.all(
//                 currentEmployees.map(async (employeeShift) => {
//                   await tx.employeeShiftLocationSettings.deleteMany({
//                     where: {
//                       employeeShiftTemplateId: employeeShift.id,
//                       weekDayId: { in: removedWeekdayIds },
//                     },
//                   });
//                 }),
//               );
//             }

//             await tx.shiftDayTemplate.updateMany({
//               where: { id: { in: removedDayIds } },
//               data: {
//                 isActive: false,
//                 archivedAt: new Date(),
//               },
//             });

//             await tx.shiftBreakTemplate.updateMany({
//               where: {
//                 shiftDayTemplateId: { in: removedDayIds },
//                 isActive: true,
//               },
//               data: {
//                 isActive: false,
//                 archivedAt: new Date(),
//               },
//             });
//           }
//           console.timeEnd('🗃 Archive removed days');
//         }

//         console.timeEnd('⏱ Transaction duration');
//         console.groupEnd();

//         return { shiftId: shift.id };
//       },
//       {
//         isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
//         maxWait: 10000,
//         timeout: 30000,
//       },
//     );

//     if (!updatedShift) {
//       console.warn('⚠️ Shift not found:', shiftId);
//       res.status(404).json({
//         success: false,
//         message: 'Shift not found.',
//       });
//       return;
//     }

//     // Send emails in background
//     const employees = await ShiftEmployeeService.getEmployeesByShiftId(shiftId);

//     if (employees.length > 0) {
//       const shiftDetails = await prisma.shiftTemplate.findUnique({
//         where: { id: shiftId },
//         select: {
//           shiftName: true,
//           branchId: true,
//         },
//       });
//       const branch = await prisma.branch.findUnique({
//         where: { id: shiftDetails?.branchId },
//       });

//       const shiftName = shiftDetails?.shiftName || 'Unknown Shift';
//       const branchName = branch?.name || 'Unknown Branch';

//       const groupedEmployees = ShiftEmployeeService.groupEmployeesByLocale(employees);

//       const emailPromises = Array.from(groupedEmployees.entries()).map(
//         async ([employeeLocale, employeesInLocale]) => {
//           const employeeEmails = employeesInLocale.map((emp) => emp.email);
//           await sendShiftUpdateEmails(
//             employeeEmails,
//             shiftName,
//             branchName,
//             employeeLocale as Locale,
//           );
//         },
//       );

//       Promise.all(emailPromises).catch((error) => {
//         console.error('❌ Error sending shift update emails:', error);
//       });
//     }

//     // Get updated shift data
//     const shiftData = await ShiftDataService.getShiftData(shiftId, {
//       includeValidation: true,
//       includeStatistics: true,
//       locale: locale,
//     });

//     res.status(200).json({
//       success: true,
//       data: shiftData,
//       message: 'Shift updated successfully',
//     });
//   } catch (error: unknown) {
//     console.error('❌ Error during shift update:', error);
//     console.error('Error details:', JSON.stringify(error, Object.getOwnPropertyNames(error), 2));

//     res.status(500).json({
//       success: false,
//       message: 'Failed to update shift',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };
