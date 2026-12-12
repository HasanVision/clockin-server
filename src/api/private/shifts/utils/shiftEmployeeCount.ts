// import { getPrisma } from 'src/db/prisma.service';

// export async function getEmployeeCountForShift(shiftTemplateId: string): Promise<number> {
//   try {
//     const prisma = await getPrisma();
//     return await prisma.employeeShiftTemplate.count({
//       where: {
//         shiftTemplateId,
//         isActive: true,
//       },
//     });
//   } catch {
//     const prisma = await getPrisma();
//     console.warn('[Prisma Optimize] Monitoring not active - falling back to simple count');
//     return prisma.employeeShiftTemplate.count({
//       where: { shiftTemplateId },
//     });
//   }
// }

// import { ShiftTemplate, ShiftDayTemplate } from '@prisma/client';
// import { formatHoursToHMM } from '../../../../time-utils/formatTime';

// export interface ShiftStatistics {
//   employeeCount: number;

//   totalWeeklyHours: {
//     net: string;
//     gross: string;
//     rawNet: number;
//     rawGross: number;
//   };
// }

// export interface ShiftWithDays extends ShiftTemplate {
//   shiftTemplatedays: (ShiftDayTemplate & {
//     shiftTemplateBreaks: {
//       startTime: Date | null;
//       endTime: Date | null;
//     }[];
//   })[];
// }

// export const calculateShiftStatistics = (
//   shift: ShiftWithDays,
//   employeeCount: number,
//   employeeNames?: string[],
// ): ShiftStatistics => {
//   const calculateDuration = (start: string | Date | null, end: string | Date | null): number => {
//     if (!start || !end) return 0;

//     const startDate = new Date(start);
//     const endDate = new Date(end);

//     return parseFloat(((endDate.getTime() - startDate.getTime()) / 3_600_000).toFixed(4));
//   };

//   const { netHours, grossHours } = shift.shiftTemplatedays.reduce(
//     (acc, day) => {
//       // Use UTC times for calculations (the original stored values)
//       const dayStart = (day as any).startTimeUTC || day.startTime;
//       const dayEnd = (day as any).endTimeUTC || day.endTime;

//       const dayHours = calculateDuration(dayStart, dayEnd);
//       const breakHours = day.shiftTemplateBreaks.reduce((total, brk) => {
//         const breakStart = (brk as any).startTimeUTC || brk.startTime;
//         const breakEnd = (brk as any).endTimeUTC || brk.endTime;
//         return total + calculateDuration(breakStart, breakEnd);
//       }, 0);
//       return {
//         netHours: acc.netHours + (dayHours - breakHours),
//         grossHours: acc.grossHours + dayHours,
//       };
//     },
//     { netHours: 0, grossHours: 0 },
//   );

//   return {
//     employeeCount,

//     totalWeeklyHours: {
//       net: formatHoursToHMM(netHours),
//       gross: formatHoursToHMM(grossHours),
//       rawNet: parseFloat(netHours.toFixed(2)),
//       rawGross: parseFloat(grossHours.toFixed(2)),
//     },
//   };
// };
