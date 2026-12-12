// import { fromZonedTime } from 'date-fns-tz';
// import type { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';
// import { db } from '../../prisma/db';

// // Translation object for shift template descriptions
// const translations = {
//   en: {
//     shiftName: 'Morning Shift',
//     description: 'Default 9-5 shift with breaks',
//     morningBreak: 'Morning Break',
//     lunchBreak: 'Lunch Break',
//     afternoonBreak: 'Afternoon Break',
//   },
//   fr: {
//     shiftName: 'Quotidien Matin',
//     description: 'Quart par défaut 9h-17h avec pauses',
//     morningBreak: 'Pause Matin',
//     lunchBreak: 'Pause Déjeuner',
//     afternoonBreak: 'Pause Après-midi',
//   },
//   ar: {
//     shiftName: 'وردية الصباح',
//     description: 'وردية افتراضية 9-5 مع استراحات',
//     morningBreak: 'استراحة الصباح',
//     lunchBreak: 'استراحة الغداء',
//     afternoonBreak: 'استراحة بعد الظهر',
//   },
//   tr: {
//     shiftName: 'Sabah Vardiyası',
//     description: 'Molalı varsayılan 9-5 vardiyası',
//     morningBreak: 'Sabah Molası',
//     lunchBreak: 'Öğle Yemeği Molası',
//     afternoonBreak: 'Öğleden Sonra Molası',
//   },
//   es: {
//     shiftName: 'Turno Matutino',
//     description: 'Turno predeterminado de 9 a 5 con pausas',
//     morningBreak: 'Pausa Matutina',
//     lunchBreak: 'Pausa de Almuerzo',
//     afternoonBreak: 'Pausa Vespertina',
//   },
//   de: {
//     shiftName: 'Morgen Schicht',
//     description: 'Standard 9-5 Schicht mit Pausen',
//     morningBreak: 'Morgenpause',
//     lunchBreak: 'Mittagspause',
//     afternoonBreak: 'Nachmittagspause',
//   },
// };

// export const createDefaultShiftTemplate = async (
//   branchId: string,
//   timezone: string,
//   locale: Locale,
// ) => {
//   const t = translations[locale] || translations.en;

//   const existing = await db.orm.public.ShiftTemplate
//     .where({
//       branchId,
//       shiftName: t.shiftName,
//       isActive: true,
//     })
//     .first();

//   if (existing) {
//     return existing;
//   }

//  const weekdays = await db.orm.public.Weekday
//   .where((w) => w.name.in(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']))
//   .select('id', 'name')
//   .all();
//   const shiftTemplate = await db.orm.public.ShiftTemplate.create({
//     branchId,
//     shiftName: t.shiftName,
//     description: t.description,
//     isActive: true,
//     updatedAt: new Date(), // remove if @default(now()) is in schema
//   });

//   // Helper to create a date with the specified time in the target timezone
//   const createTimeInTimezone = (hour: number, minute = 0): Date => {
//     // Get current date to have a valid date object
//     const now = new Date();

//     const year = now.getFullYear();
//     const month = String(now.getMonth() + 1).padStart(2, '0');
//     const day = String(now.getDate()).padStart(2, '0');
//     const hourStr = String(hour).padStart(2, '0');
//     const minuteStr = String(minute).padStart(2, '0');

//     const localTimeString = `${year}-${month}-${day}T${hourStr}:${minuteStr}:00`;

//     // Convert local time to UTC
//     return fromZonedTime(localTimeString, timezone);
//   };

//   // Create 9:00 AM in local timezone, convert to UTC
//   const defaultStartTime = createTimeInTimezone(9, 0);
//   // Create 5:00 PM in local timezone, convert to UTC
//   const defaultEndTime = createTimeInTimezone(17, 0);

//   const defaultBreaks = [
//     {
//       name: t.morningBreak,
//       startHour: 10,
//       startMinute: 30,
//       endHour: 10,
//       endMinute: 45,
//     },
//     {
//       name: t.lunchBreak,
//       startHour: 12,
//       startMinute: 0,
//       endHour: 13,
//       endMinute: 0,
//     },
//     {
//       name: t.afternoonBreak,
//       startHour: 15,
//       startMinute: 30,
//       endHour: 15,
//       endMinute: 45,
//     },
//   ];

//   for (const weekday of weekdays) {
//     const shiftDay = await db.orm.public.ShiftDayTemplate.create({
//       shiftTemplateId: shiftTemplate.id,
//       weekdayId: weekday.id,
//       startTime: defaultStartTime,
//       endTime: defaultEndTime,
//       version: 1,
//       isActive: true,
//       updatedAt: new Date(), // remove if @default(now()) is in schema
//     });

//     for (const breakItem of defaultBreaks) {
//       const breakStartTime = createTimeInTimezone(breakItem.startHour, breakItem.startMinute);
//       const breakEndTime = createTimeInTimezone(breakItem.endHour, breakItem.endMinute);

//       await db.orm.public.ShiftBreakTemplate.create({
//         shiftDayTemplateId: shiftDay.id,
//         name: breakItem.name,
//         startTime: breakStartTime,
//         endTime: breakEndTime,
//         isActive: true,
//         updatedAt: new Date(), // remove if @default(now()) is in schema
//       });
//     }
//   }
//   return shiftTemplate;
// };