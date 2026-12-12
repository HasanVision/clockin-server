// import { getPrisma } from 'src/db/prisma.service';

// export const createDefaultWeekend = async (branchId: string) => {
//   const prisma = await getPrisma();

//   return await prisma.$transaction(async (prisma) => {
//     const weekdays = await prisma.weekday.findMany({
//       select: { id: true, name: true },
//     });

//     const weekendDays = ['Saturday', 'Sunday']; // 👈 define weekends

//     const createdWeekends = await Promise.all(
//       weekdays.map(async (weekday) => {
//         const isWeekend = weekendDays.includes(weekday.name);

//         return prisma.branchWeekend.create({
//           data: {
//             branchId,
//             dayName: weekday.name,
//             weekDayId: weekday.id,
//             isWeekend,
//           },
//         });
//       }),
//     );

//     return {
//       weekend: createdWeekends,
//     };
//   });
// };
