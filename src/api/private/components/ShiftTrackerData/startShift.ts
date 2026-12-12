// import { Request, Response } from 'express';

// import { getPrisma } from 'src/db/prisma.service';
// import { BranchHolidayUtil } from '../../branch/Manager/holiday/holiday';
// import { CurrentWorkStatusResponseSchema, getISOWeekNumber } from '../../../../zod';
// import { pusherServer } from '../../../../../server/pusher';

// const startShift = async (req: Request, res: Response): Promise<void> => {
//   const requestStartTime = Date.now();
//   const prisma = await getPrisma();
//   const {
//     startTime,
//     scheduleType,
//     shiftTemplateId: shiftTemplateDayId,
//     note,
//     nameOther,
//     location,
//   } = req.body;

//   const { selectedProfileId: profileId } = req.auth;

//   const userTimezone = req.timezone;

//   if (!profileId) {
//     console.warn('[startShift] ❌ No profileId in auth.');
//     res.status(400).json({ error: 'No profile selected' });
//     return;
//   }

//   try {
//     const employee = await prisma.employee.findFirst({
//       where: { profileId, isActive: true },
//       select: {
//         id: true,
//         branchId: true,
//       },
//     });

//     if (!employee?.id) {
//       console.warn('[startShift] ❌ Employee not found or missing id');
//       res.status(404).json({ error: 'Employee not found' });
//       return;
//     }

//     const employeeId = employee.id;
//     const branchId = employee.branchId;

//     const branch = await prisma.branch.findUnique({
//       where: { id: branchId },
//       include: { timezone: true },
//     });

//     const branchTimezone = branch?.timezone?.name || 'America/Toronto';

//     // Get current overtime rule
//     const currentOverTimeRule = await prisma.overtimeRule.findFirst({
//       where: { branchId, isActive: true },
//       select: { id: true },
//     });

//     const overTimeRuleId = currentOverTimeRule?.id;

//     const employeePayDates = await prisma.payDate.findMany({
//       where: { employeeId, isActive: true },
//       orderBy: { endsOn: 'asc' },
//     });

//     const now = new Date();
//     let selectedPayDateId: string | undefined;
//     let selectedPayDate: any = null;

//     // Find active pay period
//     for (const payDate of employeePayDates) {
//       if (payDate.startsOn <= now && payDate.endsOn >= now) {
//         selectedPayDate = payDate;
//         selectedPayDateId = payDate.id;

//         break;
//       }
//     }

//     // If no active pay period, find next upcoming
//     if (!selectedPayDateId) {
//       const upcomingPayDates = employeePayDates
//         .filter((payDate) => payDate.startsOn > now)
//         .sort((a, b) => a.startsOn.getTime() - b.startsOn.getTime());

//       if (upcomingPayDates.length > 0) {
//         selectedPayDate = upcomingPayDates[0];
//         selectedPayDateId = upcomingPayDates[0].id;
//       } else {
//         console.error(`❌ [startShift] No valid pay date found for employee ${employeeId}`);
//         res.status(400).json({ error: 'No valid pay period found for this shift' });
//         return;
//       }
//     }

//     // -------------------------------------------------------
//     // CHECK IF TEMPLATE SHIFT ALREADY EXISTS TODAY (UTC)
//     // -------------------------------------------------------
//     if (shiftTemplateDayId) {
//       // Get today's UTC date range
//       const todayStartUTC = new Date();
//       todayStartUTC.setUTCHours(0, 0, 0, 0);

//       const tomorrowStartUTC = new Date(todayStartUTC);
//       tomorrowStartUTC.setUTCDate(tomorrowStartUTC.getUTCDate() + 1);

//       const existingTodayTemplateShift = await prisma.actualShift.findFirst({
//         where: {
//           employeeId,
//           shiftTemplateDayId,
//           isTemplateBased: true,
//           startTime: {
//             gte: todayStartUTC,
//             lt: tomorrowStartUTC,
//           },
//         },
//       });

//       if (existingTodayTemplateShift) {
//         console.warn('[startShift] ⚠️ Template shift already exists today');

//         let profileWageSystem = null;
//         const payData = await prisma.employeePayData.findFirst({
//           where: { employeeId: employee.id, status: 'CURRENT' },
//           select: { wageSystem: true },
//         });
//         profileWageSystem = payData?.wageSystem;

//         const statusMessage =
//           existingTodayTemplateShift.status === 'in_progress' ? 'in progress' : 'completed';

//         const responseData = {
//           success: true,
//           message: `A template-based shift already exists (${statusMessage})`,
//           data: {
//             shift: existingTodayTemplateShift,
//             break: null,
//             profileWageSystem,
//           },
//         };

//         const validatedResponse = CurrentWorkStatusResponseSchema.parse(responseData);
//         res.status(200).json(validatedResponse);
//         return;
//       }
//     }

//     // -------------------------------------------------------
//     // CHECK IF ACTIVE SHIFT ALREADY EXISTS
//     // -------------------------------------------------------
//     const activeShift = await prisma.actualShift.findFirst({
//       where: { status: 'in_progress', profileId },
//     });

//     if (activeShift) {
//       console.warn('[startShift] ❌ Active shift already in progress:', activeShift.id);
//       res.status(400).json({ message: 'An active shift is already in progress.' });
//       return;
//     }

//     // -------------------------------------------------------
//     // CALCULATE SCHEDULED TIMES USING BRANCH TIMEZONE
//     // -------------------------------------------------------
//     let scheduledStartShift: Date | null = null;
//     let scheduledEndShift: Date | null = null;

//     if (shiftTemplateDayId) {
//       const shiftTemplateDay = await prisma.shiftDayTemplate.findUnique({
//         where: { id: shiftTemplateDayId },
//       });

//       if (shiftTemplateDay?.startTime && shiftTemplateDay?.endTime) {
//         // Get the current date in branch timezone
//         const nowBranch = new Date(
//           new Date().toLocaleString('en-US', { timeZone: branchTimezone }),
//         );
//         const branchYear = nowBranch.getFullYear();
//         const branchMonth = nowBranch.getMonth();
//         const branchDay = nowBranch.getDate();

//         // Create scheduled times in branch timezone first
//         const scheduledStartBranch = new Date(
//           branchYear,
//           branchMonth,
//           branchDay,
//           shiftTemplateDay.startTime.getUTCHours(),
//           shiftTemplateDay.startTime.getUTCMinutes(),
//           shiftTemplateDay.startTime.getUTCSeconds(),
//         );

//         let scheduledEndBranch = new Date(
//           branchYear,
//           branchMonth,
//           branchDay,
//           shiftTemplateDay.endTime.getUTCHours(),
//           shiftTemplateDay.endTime.getUTCMinutes(),
//           shiftTemplateDay.endTime.getUTCSeconds(),
//         );

//         // Handle overnight shifts
//         const autoDetectedOvernight = scheduledEndBranch <= scheduledStartBranch;
//         const flagOvernight = shiftTemplateDay.isEndNextDay === true;
//         const shouldAddNextDay = flagOvernight || autoDetectedOvernight;

//         if (shouldAddNextDay) {
//           scheduledEndBranch.setDate(scheduledEndBranch.getDate() + 1);
//         }

//         // Convert branch times to UTC for storage
//         scheduledStartShift = new Date(
//           scheduledStartBranch.toLocaleString('en-US', { timeZone: 'UTC' }),
//         );
//         scheduledEndShift = new Date(
//           scheduledEndBranch.toLocaleString('en-US', { timeZone: 'UTC' }),
//         );
//       }
//     }

//     const startDate = new Date(startTime);
//     const { weekNumber } = getISOWeekNumber(startDate);

//     // Get pay data
//     const payData = await prisma.employeePayData.findFirst({
//       where: { employeeId, status: 'CURRENT', canceledOn: null },
//     });

//     // Check if today is a holiday (using UTC date)
//     const isTodayHoliday = await BranchHolidayUtil.isHolidayForBranch(branchId, now);
//     const branchHolidayId = isTodayHoliday.holiday?.id;

//     // -------------------------------------------------------
//     // USE TRANSACTION TO ENSURE DATA CONSISTENCY
//     // -------------------------------------------------------

//     const result = await prisma.$transaction(async (tx) => {
//       // 1. Mark ALL pay dates as PASSED that have ended before the selected pay date
//       const olderPayDates = employeePayDates.filter(
//         (pd) => pd.endsOn < selectedPayDate.endsOn && pd.id !== selectedPayDateId,
//       );

//       if (olderPayDates.length > 0) {
//         await tx.payDate.updateMany({
//           where: {
//             id: { in: olderPayDates.map((pd) => pd.id) },
//             status: { not: 'PASSED' },
//           },
//           data: { status: 'PASSED' },
//         });
//       }

//       // 2. Mark the selected pay date as CURRENT
//       if (selectedPayDate.status !== 'CURRENT') {
//         await tx.payDate.update({
//           where: { id: selectedPayDateId },
//           data: { status: 'CURRENT' },
//         });
//       }

//       // 3. Mark any pay dates that have already passed their end date as PASSED (safety check)
//       const endedPayDates = employeePayDates.filter(
//         (pd) => pd.endsOn < now && pd.status !== 'PASSED' && pd.id !== selectedPayDateId,
//       );

//       if (endedPayDates.length > 0) {
//         await tx.payDate.updateMany({
//           where: {
//             id: { in: endedPayDates.map((pd) => pd.id) },
//             status: { not: 'PASSED' },
//           },
//           data: { status: 'PASSED' },
//         });
//       }

//       // Create the shift
//       const shift = await tx.actualShift.create({
//         data: {
//           employeeId,
//           shiftTemplateDayId: shiftTemplateDayId || null,
//           isTemplateBased: !!shiftTemplateDayId,
//           scheduledStartShift,
//           scheduledEndShift,
//           scheduleType,
//           startTime: new Date(startTime), // UTC from client
//           ISOWeekNumber: weekNumber,
//           branchHolidayId,
//           overTimeRuleId,
//           actualShiftTimezone: userTimezone, // Store branch timezone for display only
//           payDateId: selectedPayDateId,
//           status: 'in_progress',
//           shiftType: 'regular',
//           profileId,
//           payDataId: payData?.id,
//           shiftNote: note || null,
//           nameOther: nameOther || null,
//         },
//       });

//       // Save location if provided
//       if (location?.lat && location?.lon) {
//         await tx.actualShiftLocation.create({
//           data: {
//             actualShiftId: shift.id,
//             lat: location.lat,
//             lon: location.lon,
//             actionType: location.actionType || 'CLOCK_IN',
//             accuracy: location.accuracy || null,
//             deviceType: location.deviceType || null,
//             timestamp: new Date(),
//           },
//         });
//       }

//       return shift;
//     });

//     // -------------------------------------------------------
//     // WAGE SYSTEM LOOKUP
//     // -------------------------------------------------------
//     let profileWageSystem = null;
//     if (result && employee) {
//       const payDataResult = await prisma.employeePayData.findFirst({
//         where: { employeeId: employee.id, status: 'CURRENT' },
//         select: { wageSystem: true },
//       });
//       profileWageSystem = payDataResult?.wageSystem;
//     }

//     // Get current break if any
//     const currentBreak = await prisma.actualBreak.findFirst({
//       where: { actualShiftId: result?.id, progressStatus: 'in_progress' },
//     });

//     const responseData = {
//       success: true,
//       message: 'Shift started successfully',
//       data: {
//         shift: result
//           ? {
//               ...result,
//               startTime: result.startTime.toISOString(),
//               scheduledStartShift: result.scheduledStartShift?.toISOString() || null,
//               scheduledEndShift: result.scheduledEndShift?.toISOString() || null,
//               endTime: result.endTime?.toISOString() || null,
//               createdAt: result.createdAt.toISOString(),
//               updatedAt: result.updatedAt.toISOString(),
//             }
//           : null,
//         break: currentBreak
//           ? {
//               ...currentBreak,
//               startBreakTime: currentBreak.startBreakTime?.toISOString() || null,
//               scheduledStartBreak: currentBreak.scheduledStartBreak?.toISOString() || null,
//               scheduledEndBreak: currentBreak.scheduledEndBreak?.toISOString() || null,
//               endBreakTime: currentBreak.endBreakTime?.toISOString() || null,
//               createdAt: currentBreak.createdAt.toISOString(),
//               updatedAt: currentBreak.updatedAt.toISOString(),
//             }
//           : null,
//         profileWageSystem,
//       },
//     };

//     const validatedResponse = CurrentWorkStatusResponseSchema.parse(responseData);

//     // Trigger Pusher event for real-time updates
//     setTimeout(() => {
//       pusherServer.events.triggerShiftStarted(profileId, validatedResponse);
//     }, 100);

//     const duration = Date.now() - requestStartTime;

//     res.status(200).json(validatedResponse);
//   } catch (error) {
//     const duration = Date.now() - requestStartTime;
//     console.error('\n=================================');
//     console.error('[startShift] ❌ FATAL ERROR');
//     console.error('=================================');
//     console.error('[startShift] Duration:', duration, 'ms');
//     console.error('[startShift] Request context:', {
//       profileId,
//       startTime,
//       shiftTemplateDayId,
//       note,
//       nameOther,
//       timestamp: new Date().toISOString(),
//     });
//     console.error('[startShift] Error object:', error);
//     console.error(
//       '[startShift] Error message:',
//       error instanceof Error ? error.message : 'Unknown error',
//     );
//     console.error('[startShift] Error stack:', error instanceof Error ? error.stack : undefined);
//     console.error('=================================\n');

//     res.status(500).json({ error: 'Internal Server Error' });
//   }
// };

// export default startShift;
