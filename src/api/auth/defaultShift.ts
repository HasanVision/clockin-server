import { getPrisma } from 'src/db/prisma.service';
import { fromZonedTime } from 'date-fns-tz';
import { Locale } from '../private/components/notifications/getProcessor/shift-attendance.generator';

// Translation object for shift template descriptions
const translations = {
  en: {
    shiftName: 'Morning Shift',
    description: 'Default 9-5 shift with breaks',
    morningBreak: 'Morning Break',
    lunchBreak: 'Lunch Break',
    afternoonBreak: 'Afternoon Break',
  },
  fr: {
    shiftName: 'Quotidien Matin',
    description: 'Quart par défaut 9h-17h avec pauses',
    morningBreak: 'Pause Matin',
    lunchBreak: 'Pause Déjeuner',
    afternoonBreak: 'Pause Après-midi',
  },
  ar: {
    shiftName: 'وردية الصباح',
    description: 'وردية افتراضية 9-5 مع استراحات',
    morningBreak: 'استراحة الصباح',
    lunchBreak: 'استراحة الغداء',
    afternoonBreak: 'استراحة بعد الظهر',
  },
  tr: {
    shiftName: 'Sabah Vardiyası',
    description: 'Molalı varsayılan 9-5 vardiyası',
    morningBreak: 'Sabah Molası',
    lunchBreak: 'Öğle Yemeği Molası',
    afternoonBreak: 'Öğleden Sonra Molası',
  },
  es: {
    shiftName: 'Turno Matutino',
    description: 'Turno predeterminado de 9 a 5 con pausas',
    morningBreak: 'Pausa Matutina',
    lunchBreak: 'Pausa de Almuerzo',
    afternoonBreak: 'Pausa Vespertina',
  },
  de: {
    shiftName: 'Morgen Schicht',
    description: 'Standard 9-5 Schicht mit Pausen',
    morningBreak: 'Morgenpause',
    lunchBreak: 'Mittagspause',
    afternoonBreak: 'Nachmittagspause',
  },
};

export const createDefaultShiftTemplate = async (
  branchId: string,
  timezone: string,
  locale: Locale,
) => {
  const t = translations[locale] || translations.en;
  const prisma = await getPrisma();

  const existing = await prisma.shiftTemplate.findFirst({
    where: {
      branchId,
      shiftName: t.shiftName,
      isActive: true,
    },
  });

  if (existing) {
    return existing;
  }

  const weekdays = await prisma.weekday.findMany({
    where: {
      name: {
        in: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      },
    },
    select: {
      id: true,
      name: true,
    },
  });

  const shiftTemplate = await prisma.shiftTemplate.create({
    data: {
      branchId,
      shiftName: t.shiftName,
      description: t.description,
      isActive: true,
    },
  });

  // Helper to create a date with the specified time in the target timezone
  const createTimeInTimezone = (hour: number, minute = 0): Date => {
    // Get current date to have a valid date object
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hourStr = String(hour).padStart(2, '0');
    const minuteStr = String(minute).padStart(2, '0');

    const localTimeString = `${year}-${month}-${day}T${hourStr}:${minuteStr}:00`;

    // Convert local time to UTC
    return fromZonedTime(localTimeString, timezone);
  };

  // Create 9:00 AM in local timezone, convert to UTC
  const defaultStartTime = createTimeInTimezone(9, 0);
  // Create 5:00 PM in local timezone, convert to UTC
  const defaultEndTime = createTimeInTimezone(17, 0);

  const defaultBreaks = [
    {
      name: t.morningBreak,
      startHour: 10,
      startMinute: 30,
      endHour: 10,
      endMinute: 45,
    },
    {
      name: t.lunchBreak,
      startHour: 12,
      startMinute: 0,
      endHour: 13,
      endMinute: 0,
    },
    {
      name: t.afternoonBreak,
      startHour: 15,
      startMinute: 30,
      endHour: 15,
      endMinute: 45,
    },
  ];

  for (const weekday of weekdays) {
    const shiftDay = await prisma.shiftDayTemplate.create({
      data: {
        shiftTemplateId: shiftTemplate.id,
        weekdayId: weekday.id,
        startTime: defaultStartTime,
        endTime: defaultEndTime,
        version: 1,
        isActive: true,
      },
    });

    for (const breakItem of defaultBreaks) {
      const breakStartTime = createTimeInTimezone(breakItem.startHour, breakItem.startMinute);
      const breakEndTime = createTimeInTimezone(breakItem.endHour, breakItem.endMinute);

      await prisma.shiftBreakTemplate.create({
        data: {
          shiftDayTemplateId: shiftDay.id,
          name: breakItem.name,
          startTime: breakStartTime,
          endTime: breakEndTime,
          isActive: true,
        },
      });
    }
  }
  return shiftTemplate;
};
