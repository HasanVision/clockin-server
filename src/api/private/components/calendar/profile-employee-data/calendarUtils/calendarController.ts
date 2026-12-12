// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getWeekdayName } from './calendarUtils';
// import { CalendarService } from './calendarService';
// import { getEmployeeEmploymentTypeDates } from '../../../../employees/utils/getEmployeEmploymentTypeDates';

// export class CalendarController {
//   static async getCalendarData(req: Request, res: Response): Promise<void> {
//     try {
//       const { selectedProfileId: profileId } = req.auth;
//       const prisma = await getPrisma();
//       const userTimezone = req.timezone;

//       const employee = await CalendarController.getEmployee(profileId);

//       if (!employee) {
//         console.warn('❌ [CalendarController] Employee not found for profileId:', profileId);

//         res.status(404).json({ error: 'Employee not found' });
//         return;
//       }

//       const calendarData = await CalendarService.getEmployeeCalendarData(employee.id);

//       if (!calendarData.hasShift) {
//         res.status(200).json({
//           success: true,
//           hasShift: false,
//           message: 'No active shift assigned',
//         });

//         return;
//       }

//       const { data: shiftData } = calendarData;

//       const employmentDates = await getEmployeeEmploymentTypeDates(employee.id);
//       const { startDate, endDate } = CalendarController.getDateRange(employmentDates);

//       const holidayMap = CalendarController.buildHolidayMap(shiftData?.branch?.BranchHoliday);

//       const dailyShiftData = await CalendarController.buildDailyShiftDataFullCalendar(
//         shiftData,
//         startDate,
//         endDate,
//         userTimezone,
//       );

//       const response = {
//         success: true,
//         dailyShiftData,
//         message: 'Complete shift data with actual shifts and holidays for each day',
//       };

//       res.status(200).json(response);
//     } catch (error) {
//       console.error('🔴 [CalendarController] Error:', error);
//       res.status(500).json({ error: 'Internal Server Error' });
//     }
//   }

//   private static async getEmployee(profileId: string) {
//     const prisma = await getPrisma();
//     return await prisma.employee.findFirst({
//       where: { profileId },
//       select: {
//         id: true,
//       },
//     });
//   }

//   private static getDateRange(employmentDates: any) {
//     const startDate = employmentDates?.startOn || new Date(new Date().getFullYear(), 0, 1);

//     const getEndOfYear = () => new Date(new Date().getFullYear(), 11, 31, 23, 59, 59, 999);

//     const endDate = employmentDates?.endBy
//       ? new Date(Math.min(employmentDates.endBy.getTime(), getEndOfYear().getTime()))
//       : getEndOfYear();

//     return { startDate, endDate };
//   }

//   private static buildHolidayMap(branchHolidays: any[] | undefined) {
//     const holidayMap = new Map<string, any>();

//     if (branchHolidays) {
//       branchHolidays.forEach((branchHoliday) => {
//         const dateStr = branchHoliday.date.toISOString().split('T')[0];

//         holidayMap.set(dateStr, {
//           id: branchHoliday.holidayId,
//           name: branchHoliday.name,
//           date: branchHoliday.date.toISOString(),
//           isActive: branchHoliday.isActive,
//         });
//       });
//     }

//     return holidayMap;
//   }

//   private static async buildDailyShiftDataFullCalendar(
//     shiftData: any,
//     startDate: Date,
//     endDate: Date,
//     userTimezone: string,
//   ) {
//     const dailyShiftData = [];
//     const currentDate = new Date(startDate);
//     const activeShiftTemplate = shiftData.EmployeeShiftTemplate?.[0]?.shiftTemplate;

//     let dayCount = 0;

//     while (currentDate <= endDate) {
//       dayCount++;

//       const shouldLogDay = dayCount <= 10;

//       const currentDateInUserTz = new Date(
//         currentDate.toLocaleString('en-US', { timeZone: userTimezone }),
//       );

//       const dateStr = currentDateInUserTz.toISOString().split('T')[0];
//       const weekday = getWeekdayName(currentDateInUserTz);

//       const holiday =
//         CalendarController.buildHolidayMap(shiftData.branch?.BranchHoliday).get(dateStr) || null;

//       const templateDay = activeShiftTemplate?.shiftTemplatedays?.find(
//         (day: any) => day.weekday?.name === weekday,
//       );

//       const dailyShifts =
//         shiftData.ActualShift?.filter((shift: any) => {
//           if (!shift.startTime) return false;

//           const shiftDate = new Date(shift.startTime);

//           const shiftDateInUserTz = new Date(
//             shiftDate.toLocaleString('en-US', {
//               timeZone: userTimezone,
//             }),
//           );

//           const shiftDateStr = shiftDateInUserTz.toISOString().split('T')[0];

//           const matches = shiftDateStr === dateStr;

//           return matches;
//         }) || [];

//       let template = null;

//       // In buildDailyShiftDataFullCalendar, when calling formatTemplate:
//       if (templateDay) {
//         const locationSettingsArray =
//           shiftData.EmployeeShiftTemplate[0]?.EmployeeShiftLocationSettings || [];

//         template = CalendarService.formatTemplate(
//           templateDay,
//           locationSettingsArray,
//           userTimezone,
//           currentDateInUserTz,
//         );
//       }

//       const actual = dailyShifts.map((shift: any) => CalendarService.formatActualShift(shift));

//       dailyShiftData.push({
//         date: dateStr,
//         template,
//         actual,
//         holiday,
//       });

//       currentDate.setDate(currentDate.getDate() + 1);
//     }

//     return dailyShiftData;
//   }
// }

// export { getWeekdayName };
