// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import util from 'util';
// import { toZonedTime, fromZonedTime } from 'date-fns-tz';

// type AttendanceActionType = {
//   id: string;
//   employeeId: string;
//   shiftTemplateDayId: string | null;
//   note: string | null;
//   managerNote: string | null;
//   estimatedArrivalTime: Date | null;
//   acknowledgedAt: Date | null;
//   acknowledgedBy: string | null;
//   acknowledgementStatus: string | null;
//   attendanceAction: string | null;
//   createdAt: Date;
// };

// function getBranchDayInfo(branchTimezone: string, referenceDate = new Date()) {
//   const branchNow = toZonedTime(referenceDate, branchTimezone);

//   const branchStartLocal = new Date(branchNow);
//   branchStartLocal.setHours(0, 0, 0, 0);

//   const branchEndLocal = new Date(branchNow);
//   branchEndLocal.setHours(23, 59, 59, 999);

//   const utcStartOfDay = fromZonedTime(branchStartLocal, branchTimezone);
//   const utcEndOfDay = fromZonedTime(branchEndLocal, branchTimezone);

//   const dayName = new Intl.DateTimeFormat('en-US', {
//     weekday: 'long',
//     timeZone: branchTimezone,
//   }).format(referenceDate);

//   return {
//     branchNow,
//     utcNow: referenceDate,
//     utcStartOfDay,
//     utcEndOfDay,
//     dayName,
//   };
// }

// function copyTimeToTodayInBranchTimezone(
//   templateTime: Date,
//   branchTimezone: string,
//   referenceDate = new Date(),
// ): Date {
//   const branchNow = toZonedTime(referenceDate, branchTimezone);
//   const templateLocal = toZonedTime(templateTime, branchTimezone);

//   const localWallTime = new Date(
//     branchNow.getFullYear(),
//     branchNow.getMonth(),
//     branchNow.getDate(),
//     templateLocal.getHours(),
//     templateLocal.getMinutes(),
//     templateLocal.getSeconds(),
//     templateLocal.getMilliseconds(),
//   );

//   return fromZonedTime(localWallTime, branchTimezone);
// }

// export const fetchEmployeesList: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   const startTime = Date.now();

//   try {
//     const prisma = await getPrisma();
//     const profileId = req.profileId;
//     const branchTimezone = req.timezone || 'UTC';

//     const { branchNow, utcNow, utcStartOfDay, utcEndOfDay, dayName } =
//       getBranchDayInfo(branchTimezone);

//     const todayWeekday = await prisma.weekday.findUnique({
//       where: { name: dayName },
//       select: { id: true, name: true },
//     });

//     if (!todayWeekday) {
//       console.error(`❌ Weekday not found: ${dayName}`);
//       res.status(500).json({
//         success: false,
//         message: `Weekday not found: ${dayName}`,
//       });
//       return;
//     }

//     const branchManager = await prisma.branchManager.findFirst({
//       where: { profileId, managerStatus: 'ACTIVE' },
//       select: { id: true, branchId: true, isOwner: true },
//     });

//     if (!branchManager) {
//       console.error(`❌ No active branch manager found for profileId: ${profileId}`);
//       res.status(400).json({ error: 'Invalid or missing managerId' });
//       return;
//     }

//     const managedBranches = await prisma.profile.findUnique({
//       where: { id: profileId },
//       select: {
//         managedBranches: {
//           where: { managerStatus: 'ACTIVE', profileId },
//           select: {
//             branchId: true,
//             isOwner: true,
//             branch: {
//               select: {
//                 id: true,
//                 name: true,
//                 branchCode: true,
//                 employee: {
//                   include: {
//                     profile: {
//                       select: {
//                         id: true,
//                         profileName: true,
//                         profileRole: true,
//                         profileStatus: true,
//                         createdAt: true,
//                         profileImage: { select: { isActive: true, url: true } },
//                       },
//                     },
//                     EmployeeShiftTemplate: {
//                       where: { isActive: true },
//                       select: {
//                         shiftTemplate: {
//                           select: {
//                             shiftTemplatedays: {
//                               where: { isActive: true },
//                               select: {
//                                 id: true,
//                                 weekdayId: true,
//                                 startTime: true,
//                                 endTime: true,
//                               },
//                             },
//                           },
//                         },
//                       },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//           orderBy: { createdAt: 'asc' },
//         },
//       },
//     });

//     if (!managedBranches) {
//       console.error(`❌ No managed branches found for profileId: ${profileId}`);
//       res.status(404).json({ error: 'No managed branches found' });
//       return;
//     }

//     const branchCount = managedBranches.managedBranches.length;

//     let allEmployees = managedBranches.managedBranches.flatMap((managedBranch) =>
//       managedBranch.branch.employee.map((employee) => {
//         const shiftTemplateDays = employee.EmployeeShiftTemplate.flatMap(
//           (template) => template.shiftTemplate.shiftTemplatedays,
//         );

//         return {
//           id: employee.id,
//           createdAt: employee.createdAt.toISOString(),
//           branch: {
//             id: managedBranch.branch.id,
//             name: managedBranch.branch.name,
//             code: managedBranch.branch.branchCode,
//           },
//           profile: {
//             id: employee.profile.id,
//             profileName: employee.profile.profileName,
//             profileRole: employee.profile.profileRole,
//             profileStatus: employee.profile.profileStatus,
//             createdAt: employee.profile.createdAt,
//             profileImageUrl: employee.profile.profileImage[0],
//           },
//           shiftTemplateDays,
//         };
//       }),
//     );

//     if (!branchManager.isOwner) {
//       const ownerProfileIds = await prisma.branchManager.findMany({
//         where: {
//           isOwner: true,
//           managerStatus: 'ACTIVE',
//           branchId: {
//             in: managedBranches.managedBranches.map((mb) => mb.branchId),
//           },
//         },
//         select: { profileId: true },
//       });

//       const ownerProfileIdSet = new Set(ownerProfileIds.map((owner) => owner.profileId));

//       allEmployees = allEmployees.filter((employee) => !ownerProfileIdSet.has(employee.profile.id));
//     }

//     const employeeIds = allEmployees.map((employee) => employee.id);

//     const todaysActualShifts = await prisma.actualShift.findMany({
//       where: {
//         employeeId: { in: employeeIds },
//         OR: [
//           // Shifts that started or are scheduled for today
//           {
//             OR: [
//               { startTime: { gte: utcStartOfDay, lte: utcEndOfDay } },
//               { scheduledStartShift: { gte: utcStartOfDay, lte: utcEndOfDay } },
//             ],
//           },
//           // Stale shifts that are still in_progress but started before today
//           {
//             status: 'in_progress',
//             startTime: { lt: utcStartOfDay }, // Started before today
//             endTime: null, // Not ended yet
//           },
//         ],
//       },

//       select: {
//         id: true,
//         employeeId: true,
//         profileId: true,
//         shiftTemplateDayId: true,
//         startTime: true,
//         endTime: true,
//         scheduledStartShift: true,
//         scheduledEndShift: true,
//         status: true,
//         ShiftEditRequest: {
//           where: { editStatus: 'PENDING' },
//           select: {
//             id: true,
//             reason: true,
//             editStatus: true,
//             createdAt: true,
//             initiatedByType: true,
//             initiatedByProfile: { select: { id: true, profileName: true } },
//             disputedShiftStartTime: true,
//             disputedShiftEndTime: true,
//             originalShiftStartTime: true,
//             originalShiftEndTime: true,
//             resolutionNote: true,
//             resolvedAt: true,
//             resolvedById: true,
//             ShiftEditBreakDispute: {
//               where: { editStatus: 'PENDING' },
//               select: {
//                 id: true,
//                 breakId: true,
//                 disputedStart: true,
//                 disputedEnd: true,
//                 originalStart: true,
//                 originalEnd: true,
//                 editStatus: true,
//                 createdAt: true,
//               },
//             },
//           },
//         },
//         shiftType: true,
//         actualBreaks: true,
//       },
//       orderBy: { scheduledStartShift: 'asc' },
//     });

//     const attendanceActions = await prisma.shiftAttendanceAction.findMany({
//       where: {
//         employeeId: { in: employeeIds },
//         createdAt: { gte: utcStartOfDay, lte: utcEndOfDay },
//       },
//       select: {
//         id: true,
//         employeeId: true,
//         shiftTemplateDayId: true,
//         note: true,
//         managerNote: true,
//         estimatedArrivalTime: true,
//         acknowledgedAt: true,
//         acknowledgedBy: true,
//         acknowledgementStatus: true,
//         attendanceAction: true,
//         createdAt: true,
//       },
//       orderBy: { createdAt: 'desc' },
//     });

//     const actionTypes = attendanceActions.reduce(
//       (acc, action) => {
//         const type = action.attendanceAction || 'UNKNOWN';
//         acc[type] = (acc[type] || 0) + 1;
//         return acc;
//       },
//       {} as Record<string, number>,
//     );

//     const attendanceActionsByEmployeeId = new Map<string, AttendanceActionType[]>();

//     for (const action of attendanceActions) {
//       const existing = attendanceActionsByEmployeeId.get(action.employeeId) ?? [];
//       existing.push(action);
//       attendanceActionsByEmployeeId.set(action.employeeId, existing);
//     }

//     const shiftByEmployeeId = new Map(todaysActualShifts.map((shift) => [shift.employeeId, shift]));

//     const employeesWithStatus = allEmployees.map((employee, index) => {
//       const shift = shiftByEmployeeId.get(employee.id);
//       const employeeAttendanceActions = attendanceActionsByEmployeeId.get(employee.id) ?? [];

//       const pendingShiftEditRequests = shift?.ShiftEditRequest || [];

//       const scheduledShiftTemplate = employee.shiftTemplateDays.find(
//         (day) => day.weekdayId === todayWeekday.id,
//       );

//       let scheduledStartUTC: Date | null = null;
//       let scheduledEndUTC: Date | null = null;

//       if (scheduledShiftTemplate) {
//         scheduledStartUTC = copyTimeToTodayInBranchTimezone(
//           scheduledShiftTemplate.startTime,
//           branchTimezone,
//           utcNow,
//         );

//         scheduledEndUTC = copyTimeToTodayInBranchTimezone(
//           scheduledShiftTemplate.endTime,
//           branchTimezone,
//           utcNow,
//         );
//       }

//       const hasAbsentAction = employeeAttendanceActions.some(
//         (action) => action.attendanceAction === 'ABSENCE',
//       );

//       const hasLateAction = employeeAttendanceActions.some(
//         (action) => action.attendanceAction === 'LATE',
//       );

//       const hasPendingAction = employeeAttendanceActions.some(
//         (action) => action.acknowledgementStatus === 'PENDING',
//       );

//       const activeBreak = shift?.actualBreaks?.find(
//         (breakItem: any) => breakItem.progressStatus === 'in_progress' || !breakItem.endBreakTime,
//       );

//       const isOnBreak = !!activeBreak;

//       const profileStatus: 'ACTIVE' | 'INACTIVE' = employee.profile.profileStatus;
//       let workStatus:
//         | 'in_active'
//         | 'working_now'
//         | 'completed'
//         | 'on_break'
//         | 'scheduled_today'
//         | 'late_reported'
//         | 'absent_reported'
//         | 'no_show'
//         | 'no_shift_today' = 'no_shift_today';

//       let isLate = false;
//       let isNoShow = false;
//       let lateByMinutes = 0;
//       let missedByMinutes = 0;

//       if (profileStatus === 'INACTIVE') {
//         workStatus = 'in_active';
//       } else if (shift) {
//         if (shift.status === 'in_progress' && !shift.endTime) {
//           workStatus = isOnBreak ? 'on_break' : 'working_now';
//         } else if (shift.status === 'completed' || shift.endTime) {
//           workStatus = 'completed';
//         } else {
//           workStatus = 'scheduled_today';
//         }

//         if (shift.startTime && shift.scheduledStartShift) {
//           lateByMinutes = Math.max(
//             0,
//             Math.floor((shift.startTime.getTime() - shift.scheduledStartShift.getTime()) / 60000),
//           );

//           isLate = lateByMinutes > 0;
//         }
//       } else if (scheduledShiftTemplate && scheduledStartUTC) {
//         if (hasAbsentAction) {
//           workStatus = 'absent_reported';
//         } else if (hasLateAction) {
//           workStatus = 'late_reported';
//           isLate = true;
//         } else if (utcNow > scheduledStartUTC) {
//           workStatus = 'no_show';
//           isNoShow = true;

//           missedByMinutes = Math.max(
//             0,
//             Math.floor((utcNow.getTime() - scheduledStartUTC.getTime()) / 60000),
//           );
//         } else {
//           workStatus = 'scheduled_today';
//         }
//       }

//       return {
//         id: employee.id,
//         createdAt: employee.createdAt,
//         branch: employee.branch,
//         profile: employee.profile,
//         todayStatus: {
//           workStatus,
//           statusLabel: statusMeta[workStatus].label,
//           statusSeverity: statusMeta[workStatus].severity,
//           isWorkingNow: workStatus === 'working_now',
//           isLate,
//           lateByMinutes,
//           isNoShow,
//           missedByMinutes,
//           isOnBreak,
//           hasPendingAction,
//           activeBreak: activeBreak
//             ? {
//                 id: activeBreak.id,
//                 breakName: activeBreak.breakName,
//                 progressStatus: activeBreak.progressStatus,
//                 startBreakTime: activeBreak.startBreakTime,
//                 endBreakTime: activeBreak.endBreakTime,
//               }
//             : null,
//           attendanceActionCount: employeeAttendanceActions.length,
//           attendanceActions: employeeAttendanceActions,
//           scheduledShift: scheduledShiftTemplate
//             ? {
//                 id: scheduledShiftTemplate.id,
//                 weekdayId: scheduledShiftTemplate.weekdayId,
//                 weekdayName: dayName,
//                 scheduledStart: scheduledStartUTC,
//                 scheduledEnd: scheduledEndUTC,
//               }
//             : null,
//           shift: shift
//             ? {
//                 id: shift.id,
//                 status: shift.status,
//                 shiftType: shift.shiftType,
//                 scheduledStartShift: shift.scheduledStartShift,
//                 scheduledEndShift: shift.scheduledEndShift,
//                 actualStartTime: shift.startTime,
//                 actualEndTime: shift.endTime,
//                 pendingEditRequests: pendingShiftEditRequests.map((request) => ({
//                   id: request.id,
//                   reason: request.reason,
//                   editStatus: request.editStatus,
//                   createdAt: request.createdAt,
//                   initiatedByType: request.initiatedByType,
//                   initiatedBy: request.initiatedByProfile.profileName,
//                   disputedShiftStartTime: request.disputedShiftStartTime,
//                   disputedShiftEndTime: request.disputedShiftEndTime,
//                   originalShiftStartTime: request.originalShiftStartTime,
//                   originalShiftEndTime: request.originalShiftEndTime,
//                   resolutionNote: request.resolutionNote,
//                   resolvedAt: request.resolvedAt,
//                   resolvedBy: request.resolvedById,
//                   breakDisputes: request.ShiftEditBreakDispute,
//                 })),
//                 pendingEditRequestsCount: pendingShiftEditRequests.length,
//               }
//             : null,
//         },
//       };
//     });

//     const workingNowCount = employeesWithStatus.filter((e) => e.todayStatus.isWorkingNow).length;

//     const onBreakCount = employeesWithStatus.filter((e) => e.todayStatus.isOnBreak).length;

//     const lateCount = employeesWithStatus.filter((e) => e.todayStatus.isLate).length;

//     const noShowCount = employeesWithStatus.filter((e) => e.todayStatus.isNoShow).length;

//     const pendingActionCount = employeesWithStatus.filter(
//       (e) => e.todayStatus.hasPendingAction,
//     ).length;

//     const attendanceActionCount = employeesWithStatus.reduce(
//       (total, e) => total + e.todayStatus.attendanceActionCount,
//       0,
//     );

//     const pendingShiftEditRequestsCount = employeesWithStatus.reduce(
//       (total, e) => total + (e.todayStatus.shift?.pendingEditRequestsCount || 0),
//       0,
//     );

//     const responseData = {
//       success: true,
//       message: 'Employees retrieved successfully.',
//       summary: {
//         branchCount: managedBranches.managedBranches.length,
//         employeeCount: employeesWithStatus.length,
//         workingNowCount,
//         onBreakCount,
//         lateCount,
//         noShowCount,
//         pendingActionCount,
//         attendanceActionCount,
//         pendingShiftEditRequestsCount,
//       },
//       data: employeesWithStatus,
//       branchInfo: {
//         timezone: branchTimezone,
//         currentTimeUtc: utcNow.toISOString(),
//         branchCurrentTime: branchNow,
//         branchDayName: dayName,
//         utcStartOfDay: utcStartOfDay.toISOString(),
//         utcEndOfDay: utcEndOfDay.toISOString(),
//       },
//     };

//     const duration = Date.now() - startTime;

//     res.status(200).json(responseData);
//   } catch (error) {
//     const duration = Date.now() - startTime;

//     console.error('❌ [fetchEmployeesList] Error after', duration, 'ms:');
//     console.error('🔥 Error Type:', error instanceof Error ? error.constructor.name : typeof error);
//     console.error('🔥 Error Message:', error instanceof Error ? error.message : 'Unknown error');
//     console.error('🔥 Error Stack:', error instanceof Error ? error.stack : 'No stack trace');
//     console.error('🔥 Full Error:', util.inspect(error, { depth: null, colors: true }));

//     // Log Prisma specific error details if applicable
//     if (error && typeof error === 'object' && 'code' in error) {
//       console.error('📛 Database Error Code:', (error as any).code);
//       console.error('📛 Database Error Meta:', (error as any).meta);
//     }

//     res.status(500).json({
//       success: false,
//       message: 'Failed to fetch employees.',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// };

// // Status meta mapping (add this before using it)
// const statusMeta = {
//   in_active: {
//     label: 'Not Active',
//     severity: 'neutral',
//   },
//   working_now: {
//     label: 'Working now',
//     severity: 'success',
//   },
//   completed: {
//     label: 'Completed',
//     severity: 'neutral',
//   },
//   scheduled_today: {
//     label: 'Scheduled today',
//     severity: 'neutral',
//   },
//   late_reported: {
//     label: 'Late reported',
//     severity: 'warning',
//   },
//   on_break: {
//     label: 'On break',
//     severity: 'warning',
//   },
//   absent_reported: {
//     label: 'Absent reported',
//     severity: 'neutral',
//   },
//   no_show: {
//     label: 'No show',
//     severity: 'danger',
//   },
//   no_shift_today: {
//     label: 'No shift today',
//     severity: 'neutral',
//   },
// };
