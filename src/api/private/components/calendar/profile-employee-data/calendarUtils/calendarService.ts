// import { getPrisma } from 'src/db/prisma.service';

// export class CalendarService {
//   static async getEmployeeCalendarData(employeeId: string) {
//     const prisma = await getPrisma();

//     const shiftData = await prisma.employee.findUnique({
//       where: { id: employeeId },
//       include: {
//         profile: true,
//         EmployeeShiftTemplate: {
//           where: { isActive: true },
//           include: {
//             shiftTemplate: {
//               include: {
//                 shiftTemplatedays: {
//                   where: { isActive: true },
//                   include: {
//                     weekday: true,
//                     shiftTemplateBreaks: { orderBy: { startTime: 'asc' } },
//                   },
//                 },
//               },
//             },
//             EmployeeShiftLocationSettings: {
//               where: { isActive: true },
//               include: { weekDay: true },
//             },
//           },
//         },
//         ActualShift: {
//           where: {
//             startTime: {
//               gte: new Date(new Date().getFullYear(), 0, 1),
//               lte: new Date(new Date().getFullYear(), 11, 31, 23, 59, 59, 999),
//             },
//           },
//           include: { actualBreaks: { orderBy: { startBreakTime: 'asc' } } },
//           orderBy: { startTime: 'asc' },
//         },
//         branch: {
//           include: {
//             BranchHoliday: {
//               where: { isActive: true },
//               include: { holiday: true },
//             },
//           },
//         },
//       },
//     });

//     if (!shiftData?.EmployeeShiftTemplate.length) {
//       return { hasShift: false, data: null };
//     }
//     const firstTemplate = shiftData.EmployeeShiftTemplate[0];

//     return {
//       hasShift: true,
//       data: shiftData,
//     };
//   }

//   static formatTemplate(
//     templateDay: any,
//     locationSettings: any[],
//     userTimezone: string,
//     targetDate: Date,
//   ) {
//     try {
//       // Extract ONLY the time components from the stored template dates (which are stored in UTC)
//       const templateStart = new Date(templateDay.startTime);
//       const templateEnd = new Date(templateDay.endTime);

//       // Extract hours and minutes from template times (these are UTC hours from the stored date)
//       const startHour = templateStart.getUTCHours();
//       const startMinute = templateStart.getUTCMinutes();
//       const startSecond = templateStart.getUTCSeconds();

//       const endHour = templateEnd.getUTCHours();
//       const endMinute = templateEnd.getUTCMinutes();
//       const endSecond = templateEnd.getUTCSeconds();

//       // IMPORTANT: Use targetDate's LOCAL date components to create UTC date
//       // For a shift at 11:30 PM local time, this creates UTC as 03:30 next day
//       const startTime = new Date(
//         Date.UTC(
//           targetDate.getFullYear(), // Local year
//           targetDate.getMonth(), // Local month
//           targetDate.getDate(), // Local day
//           startHour, // Template hour (from UTC)
//           startMinute, // Template minute
//           startSecond,
//         ),
//       );

//       let endTime = new Date(
//         Date.UTC(
//           targetDate.getFullYear(),
//           targetDate.getMonth(),
//           targetDate.getDate(),
//           endHour,
//           endMinute,
//           endSecond,
//         ),
//       );

//       // Determine if this is an overnight shift (end time on next day)
//       // Use either explicit flag OR auto-detection
//       const shouldAddNextDay = templateDay.isEndNextDay === true || endTime <= startTime;

//       if (shouldAddNextDay) {
//         endTime = new Date(
//           Date.UTC(
//             targetDate.getFullYear(),
//             targetDate.getMonth(),
//             targetDate.getDate() + 1,
//             endHour,
//             endMinute,
//             endSecond,
//           ),
//         );
//       }

//       // Format breaks
//       const breaks = (templateDay.shiftTemplateBreaks || []).map((br: any) => {
//         const breakStart = new Date(br.startTime);
//         const breakEnd = new Date(br.endTime);

//         const breakStartHour = breakStart.getUTCHours();
//         const breakStartMinute = breakStart.getUTCMinutes();
//         const breakEndHour = breakEnd.getUTCHours();
//         const breakEndMinute = breakEnd.getUTCMinutes();

//         const breakStartTime = new Date(
//           Date.UTC(
//             targetDate.getFullYear(),
//             targetDate.getMonth(),
//             targetDate.getDate(),
//             breakStartHour,
//             breakStartMinute,
//           ),
//         );

//         let breakEndTime = new Date(
//           Date.UTC(
//             targetDate.getFullYear(),
//             targetDate.getMonth(),
//             targetDate.getDate(),
//             breakEndHour,
//             breakEndMinute,
//           ),
//         );

//         // Handle overnight breaks
//         const breakShouldAddNextDay = br.isEndNextDay === true || breakEndTime <= breakStartTime;

//         if (breakShouldAddNextDay) {
//           breakEndTime = new Date(
//             Date.UTC(
//               targetDate.getFullYear(),
//               targetDate.getMonth(),
//               targetDate.getDate() + 1,
//               breakEndHour,
//               breakEndMinute,
//             ),
//           );
//         }

//         return {
//           id: br.id,
//           name: br.name,
//           startTime: breakStartTime,
//           endTime: breakEndTime,
//           durationMinutes: Math.round((breakEndTime.getTime() - breakStartTime.getTime()) / 60000),
//         };
//       });

//       const locationSettingsInfo = locationSettings?.find(
//         (l) => l.weekDayId === templateDay.weekdayId,
//       );

//       if (!locationSettingsInfo) {
//         console.warn(
//           '⚠️ [formatTemplate] No location setting found for weekdayId:',
//           templateDay.weekdayId,
//         );
//       }

//       // Calculate gross duration
//       const grossDurationMinutes = Math.round((endTime.getTime() - startTime.getTime()) / 60000);

//       const result = {
//         id: templateDay.id,
//         todayDate: targetDate,
//         startTime: startTime,
//         endTime: endTime,
//         settingsLocationType:
//           locationSettingsInfo?.locationType || locationSettingsInfo?.settingsLocationType,
//         shiftTemplateBreaks: breaks,
//         grossDurationMinutes: grossDurationMinutes,
//         isOvernight: shouldAddNextDay,
//       };

//       return result;
//     } catch (error: any) {
//       console.error('🔴 [formatTemplate] Error:', error.message);
//       console.error('🔴 [formatTemplate] Error stack:', error.stack);
//       console.error('🔴 [formatTemplate] Input values:', {
//         templateDay: templateDay,
//         locationSettings: locationSettings,
//         userTimezone,
//         targetDate: targetDate,
//       });
//       return null;
//     }
//   }
//   static formatActualShift(shift: any) {
//     // Use the shift's stored timezone, fallback to UTC if not available
//     const shiftTimezone = shift.timezone;

//     // Create dates with proper timezone context
//     const startTime = new Date(shift.startTime);
//     const endTime = shift.endTime ? new Date(shift.endTime) : null;
//     const startTimeUTC = new Date(shift.startTime);
//     const endTimeUTC = shift.endTime ? new Date(shift.endTime) : null;
//     // Calculate durations in minutes
//     const totalWorkedMinutes = endTime
//       ? Math.round((endTime.getTime() - startTime.getTime()) / 60000)
//       : 0;

//     let totalBreakMinutes = 0;
//     const actualBreaks = shift.actualBreaks.map((br: any) => {
//       const breakStart = new Date(br.startBreakTime);
//       const breakEnd = br.endBreakTime ? new Date(br.endBreakTime) : null;

//       const duration = breakEnd
//         ? Math.round((breakEnd.getTime() - breakStart.getTime()) / 60000)
//         : 0;
//       if (breakEnd) totalBreakMinutes += duration;

//       return {
//         ...br,
//         startBreakTime: breakStart,
//         endBreakTime: breakEnd,
//         duration,
//         progressStatus: breakEnd ? 'completed' : 'in_progress',
//       };
//     });

//     const netWorkedMinutes = Math.max(0, totalWorkedMinutes - totalBreakMinutes);

//     return {
//       id: shift.id,
//       shiftTemplateDayId: shift.shiftTemplateDayId,
//       isTemplateBased: shift.shiftTemplateDayId !== null,
//       startTime: startTime, // Keep as UTC
//       endTime: endTime, // Keep as UTC
//       startTimeISO: startTimeUTC.toISOString(),
//       endTimeISO: endTimeUTC?.toISOString(),
//       nameOther: shift.nameOther || '',
//       note: shift.note,
//       status: endTimeUTC ? 'completed' : 'in_progress',
//       actualBreaks,
//       totalWorkedMinutes,
//       totalBreakMinutes,
//       netWorkedMinutes,
//       timezone: shiftTimezone,

//       displayStartTime: startTimeUTC.toLocaleTimeString('en-US', {
//         timeZone: shiftTimezone,
//         hour: '2-digit',
//         minute: '2-digit',
//       }),
//       displayEndTime: endTimeUTC
//         ? endTimeUTC.toLocaleTimeString('en-US', {
//             timeZone: shiftTimezone,
//             hour: '2-digit',
//             minute: '2-digit',
//           })
//         : null,
//       localStartDate: startTimeUTC.toLocaleDateString('en-US', {
//         timeZone: shiftTimezone,
//       }),
//       localEndDate: endTimeUTC
//         ? endTimeUTC.toLocaleDateString('en-US', { timeZone: shiftTimezone })
//         : null,
//     };
//   }
// }
