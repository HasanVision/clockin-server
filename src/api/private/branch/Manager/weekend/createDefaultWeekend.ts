import { randomUUID } from 'node:crypto';
import { db } from '../../../../../prisma/db'; // ⚠️ adjust ../ depth to match actual location

export const createDefaultWeekend = async (branchId: string) => {
  return await db.transaction(async (tx) => {
    // ✅ Prisma 8: PascalCase model, .select() string args, terminal .all()
    const weekdays = await tx.orm.public.Weekday
      .select('id', 'name')
      .all();

    const weekendDays = ['Saturday', 'Sunday']; // 👈 define weekends

    const createdWeekends = await Promise.all(
      weekdays.map(async (weekday) => {
        const isWeekend = weekendDays.includes(weekday.name);

        // ✅ Prisma 8: fields directly (no `data` wrapper)
        // id + updatedAt added because Prisma 8 requires them on create
        return tx.orm.public.BranchWeekend.create({
          id: randomUUID(),        // remove if schema has @default(uuid())
          branchId,
          dayName: weekday.name,
          weekDayId: weekday.id,
          isWeekend,
        });
      }),
    );

    return {
      weekend: createdWeekends,
    };
  });
};