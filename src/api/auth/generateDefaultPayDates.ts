// generateDefaultPayDates.ts

import { randomUUID } from 'node:crypto';
import { db } from '../../prisma/db.js'; // ⚠️ adjust ../ depth to match actual location
import { addDays, addMonths, lastDayOfMonth } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

// Local type — replaces `import { PaySchedule, WageSystem } from '@prisma/client'`
type PayScheduleInput = {
  compensationCycle: 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY' | 'CUSTOM';
  customPattern: string | null;
  paymentDay: number | null;
};

type WageSystemInput = 'HOURLY' | 'SALARY';

interface DefaultPayDateInput {
  employeeId: string;
  payDataId: string;
  paySchedule: PayScheduleInput;
  branchWeekends: {
    weekDay: { id: string; name: string };
    isWeekend: boolean;
  }[];
  wageSystem: WageSystemInput;
  branchId: string;
  numberOfPeriods?: number;
  startDate?: Date;
  timezone?: string;
}

export async function generateDefaultPayDates({
  employeeId,
  payDataId,
  paySchedule,
  branchWeekends,
  wageSystem,
  branchId,
  numberOfPeriods = 12,
  startDate = new Date(),
  timezone = 'UTC',
}: DefaultPayDateInput) {
  try {
    const zonedStartDate = toZonedTime(startDate, timezone);
    const normalizedStart = new Date(zonedStartDate);
    normalizedStart.setHours(0, 0, 0, 0);

    // Extract weekend day names for adjustment
    const weekendDayNames = branchWeekends
      .filter((w) => w.isWeekend === true)
      .map((w) => w.weekDay.name.toUpperCase());

    const periods = [];
    let currentStart = new Date(normalizedStart);

    for (let i = 0; i < numberOfPeriods; i++) {
      let periodEnd: Date;

      // Calculate period end based on compensation cycle
      switch (paySchedule.compensationCycle) {
        case 'WEEKLY':
          periodEnd = addDays(currentStart, 7);
          break;

        case 'BIWEEKLY':
          periodEnd = addDays(currentStart, 14);
          break;

        case 'MONTHLY':
          periodEnd = addMonths(currentStart, 1);
          break;

        case 'CUSTOM':
          if (paySchedule.customPattern) {
            const days = paySchedule.customPattern.split(',').map(Number);
            const currentDate = currentStart;
            // ✅ nullish fallback for `noUncheckedIndexedAccess`
            const nextPaymentDay =
              days.find((day) => day > currentDate.getDate()) ?? days[0] ?? 7;

            periodEnd = new Date(currentStart);
            if (nextPaymentDay > currentDate.getDate()) {
              periodEnd.setDate(nextPaymentDay);
            } else {
              periodEnd = addMonths(periodEnd, 1);
              periodEnd.setDate(nextPaymentDay);
            }
          } else if (paySchedule.paymentDay) {
            periodEnd = new Date(currentStart);
            if (paySchedule.paymentDay === 30 || paySchedule.paymentDay === 31) {
              periodEnd = lastDayOfMonth(periodEnd);
            } else {
              periodEnd.setDate(paySchedule.paymentDay);
              if (periodEnd <= currentStart) {
                periodEnd = addMonths(periodEnd, 1);
              }
            }
          } else {
            periodEnd = addDays(currentStart, 7);
          }
          break;

        default:
          periodEnd = addDays(currentStart, 7);
      }

      // Subtract 1 day to get the end of the period
      periodEnd = addDays(periodEnd, -1);

      // Adjust for weekends
      periodEnd = adjustForWeekends(periodEnd, weekendDayNames);

      // Ensure period end is not before period start
      if (periodEnd < currentStart) {
        periodEnd = new Date(currentStart);
        periodEnd.setDate(periodEnd.getDate() + 6);
        periodEnd = adjustForWeekends(periodEnd, weekendDayNames);
      }

      periods.push({
        startsOn: new Date(currentStart),
        endsOn: new Date(periodEnd),
      });

      // Move to next period start (day after period end)
      currentStart = addDays(periodEnd, 1);
    }

    // ✅ Prisma 8 requires id + updatedAt on each create row
    const payDateData = periods.map((period) => ({
      id: randomUUID(),
      updatedAt: new Date(),
      employeeId,
      payDataId,
      startsOn: period.startsOn,
      endsOn: period.endsOn,
      status: 'FUTURE' as const,
    }));

    // Insert in batches — Prisma 8 replacement for createMany + skipDuplicates
    const batchSize = 100;
    let totalCreated = 0;

    for (let i = 0; i < payDateData.length; i += batchSize) {
      const batch = payDateData.slice(i, i + batchSize);
      // ✅ createMany({ data, skipDuplicates }) → createAndCount(batch, { onConflict: 'skip' })
      // ✅ result is a plain number (was result.count)
      const result = await db.orm.public.PayDate.createAndCount(
        batch,
        { onConflict: 'skip' },
      );
      totalCreated += result;
    }

    return { count: totalCreated, periods };
  } catch (error) {
    console.error('❌ [generateDefaultPayDates] Error:', error);
    throw new Error(
      `Failed to generate default pay dates: ${
        error instanceof Error ? error.message : 'Unknown error'
      }`,
    );
  }
}

/**
 * Adjust a date to the next non-weekend day if it falls on a weekend
 */
function adjustForWeekends(date: Date, weekendDays: string[]): Date {
  const adjustedDate = new Date(date);
  const dayNames = [
    'SUNDAY',
    'MONDAY',
    'TUESDAY',
    'WEDNESDAY',
    'THURSDAY',
    'FRIDAY',
    'SATURDAY',
  ] as const;

  // ✅ `?? ''` satisfies noUncheckedIndexedAccess (getDay() always returns 0-6)
  let currentDayName: string = dayNames[adjustedDate.getDay()] ?? '';

  while (weekendDays.includes(currentDayName)) {
    adjustedDate.setDate(adjustedDate.getDate() + 1);
    currentDayName = dayNames[adjustedDate.getDay()] ?? '';
  }

  return adjustedDate;
}