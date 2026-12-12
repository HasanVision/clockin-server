// import { db } from '../../prisma/db';

// export const assignDefaultShiftToEmployee = async (employeeId: string, branchId: string) => {
//   try {
//     // 1. findFirst with filtered nested include
//     const shiftTemplate = await db.orm.public.ShiftTemplate
//       .where({ branchId, isActive: true })
//       .include('shiftTemplatedays', (rel) =>
//         rel.where({ isActive: true }).select('weekdayId'),
//       )
//       .first();

//     if (!shiftTemplate) {
//       console.warn('⚠️ [assignDefaultShiftToEmployee] No default shift found for branch:', {
//         branchId,
//         employeeId,
//       });
//       return null;
//     }

//     // 2. Simple findFirst
//     const existing = await db.orm.public.EmployeeShiftTemplate
//       .where({
//         employeeId,
//         shiftTemplateId: shiftTemplate.id,
//         isActive: true,
//       })
//       .first();

//     if (existing) {
//       return existing;
//     }

//     // 3. create
//     const employeeShift = await db.orm.public.EmployeeShiftTemplate.create({
//       employeeId,
//       shiftTemplateId: shiftTemplate.id,
//       effectiveDate: new Date(),
//       isActive: true,
//       scheduleTypeEnum: 'REMOTE',
//         updatedAt: new Date(),
//     });

//     const locations = shiftTemplate.shiftTemplatedays.map((day) => ({
//       employeeShiftTemplateId: employeeShift.id,
//       weekDayId: day.weekdayId,
//       settingsLocationType: 'REMOTE' as const,
//       isActive: true,
//     }));

//     // 4. createMany → likely createAll in Prisma 8
//     // const createdLocations = await db.orm.public.EmployeeShiftLocationSettings.createAll(
//     //   locations,
//     //   { skipDuplicates: true },
//     // );

//     return employeeShift;
//   } catch (error) {
//     console.error('❌ [assignDefaultShiftToEmployee] Error occurred:', {
//       employeeId,
//       branchId,
//       error: error instanceof Error ? error.message : 'Unknown error',
//       stack: error instanceof Error ? error.stack : undefined,
//     });
//     throw error;
//   }
// };