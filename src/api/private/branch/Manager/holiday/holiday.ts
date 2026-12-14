// utils/branchHolidayUtils.ts
import { db } from '../../../../../prisma/db'

export interface CountryHolidayWithStatus {
  id: string;
  date: Date;
  name: string;
  country: string;
  province?: string | null;
  description?: string | null;
   holidayType?: string | null | undefined;
  isAssociated: boolean; // Whether this holiday is already added to the branch
  branchHolidayId?: string | null | undefined; // Reference to BranchHoliday if associated
  associatedAt?: Date | null; // When it was associated with the branch
}

export interface ManualBranchHoliday {
  id: string;
  date: Date;
  name: string;
  isManual: true;
  createdAt: Date;
}

export interface BranchHolidaysResponse {
  country: string;
  year?: number | undefined;
  countryHolidays: CountryHolidayWithStatus[]; // All country holidays with association status
  branchManualHolidays: ManualBranchHoliday[]; // Custom holidays added manually to branch
  allHolidays: CombinedHoliday[]; // All holidays (country + manual) for easy display
  branchAssociatedHolidays: CombinedHoliday[];
}

export interface CombinedHoliday {
  id: string;
  date: Date;
  name: string;
  type: 'country' | 'manual';
  country: string;
  province?: string | null | undefined;
  description?: string | null | undefined;
   holidayType?: string | null | undefined;
  isAssociated: boolean;
  branchHolidayId?: string | null | undefined;
}

export class BranchHolidayUtil {
  /**
   * Get all holidays for a branch with association status
   * This shows ALL country holidays + branch manual holidays
   * User can see which holidays are already added and add missing ones
   */
  static async getBranchHolidays(
    branchId: string,

    year?: number,
  ): Promise<BranchHolidaysResponse> {
    try {

     const branchAddress = await db.orm.public.BranchAddress
  .where({ branchId, isActive: true })
  .select('country', 'state', 'city', 'isoCode')
  .first();

if (!branchAddress) {
  console.warn(`⚠️ No address found for branch ${branchId}, returning empty holidays`);
  return {
    country: '',
    year: year,
    countryHolidays: [],
    branchManualHolidays: [],
    allHolidays: [],
    branchAssociatedHolidays: [],
  };
}

      // 2. Build date filter for year
  let dateFilter: { date?: { gte: Date; lte: Date } } = {};
if (year) {
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31, 23, 59, 59);
  dateFilter = {
    date: {
      gte: startDate,
      lte: endDate,
    },
  };
}

let holidayQuery = db.orm.public.Holiday.where({
  country: branchAddress.isoCode as any,
  isActive: true,
  holidayType: 'National holiday',
});

if (dateFilter.date) {
  const { gte, lte } = dateFilter.date;
  holidayQuery = holidayQuery
    .where((h) => h.date.gte(gte))
    .where((h) => h.date.lte(lte));
}

const allCountryHolidays = await holidayQuery
  .select('id', 'name', 'date', 'country', 'holidayType', 'province')
  .orderBy((h) => h.date.asc())
  .all();

      // 4. Fetch already associated branch holidays
 let associatedQuery = db.orm.public.BranchHoliday.where({
  branchId,
  isActive: true,
});

if (dateFilter.date) {
  const { gte, lte } = dateFilter.date;
  associatedQuery = associatedQuery
    .where((bh) => bh.date.gte(gte))
    .where((bh) => bh.date.lte(lte));
}

const associatedBranchHolidays = await associatedQuery
  .include('holiday', (h) => h)
  .orderBy((bh) => bh.date.asc())
  .all();
      // 5. Fetch manual branch holidays (custom holidays not from country list)
let manualQuery = db.orm.public.BranchHoliday.where({
  branchId,
  isActive: true,
  holidayId: null,
});

if (dateFilter.date) {
  const { gte, lte } = dateFilter.date;
  manualQuery = manualQuery
    .where((bh) => bh.date.gte(gte))
    .where((bh) => bh.date.lte(lte));
}

const manualBranchHolidays = await manualQuery
  .orderBy((bh) => bh.date.asc())
  .all();
      // 6. Create a map of associated holidays for quick lookup
      const associatedHolidayMap = new Map<string, any>();
      for (const bh of associatedBranchHolidays) {
        if (bh.holidayId) {
          associatedHolidayMap.set(bh.holidayId, {
            branchHolidayId: bh.id,
            associatedAt: bh.createdAt,
          });
        }
      }

      // 7. Build country holidays with association status
      const countryHolidaysWithStatus: CountryHolidayWithStatus[] = allCountryHolidays.map(
        (holiday) => {
          const associated = associatedHolidayMap.get(holiday.id);
          return {
            id: holiday.id,
            date: holiday.date,
            name: holiday.name,
            country: holiday.country,
            province: holiday.province,
            holidayType: holiday.holidayType,
            isAssociated: !!associated,
            branchHolidayId: associated?.branchHolidayId || null,
            associatedAt: associated?.associatedAt || null,
          };
        },
      );

      // 8. Format manual branch holidays
      const formattedManualHolidays: ManualBranchHoliday[] = manualBranchHolidays.map((bh) => ({
        id: bh.id,
        date: bh.date,
        name: bh.name,
        isManual: true,
        createdAt: bh.createdAt,
      }));

      // 9. Create combined list for easy display
      const allHolidays: CombinedHoliday[] = [
        ...countryHolidaysWithStatus.map((h) => ({
          id: h.id,
          date: h.date,
          name: h.name,
          type: 'country' as const,
          country: h.country,
          province: h.province,
          description: h.description,
          holidayType: h.holidayType,
          isAssociated: h.isAssociated,
          branchHolidayId: h.branchHolidayId,
        })),
        ...formattedManualHolidays.map((h) => ({
          id: h.id,
          date: h.date,
          name: h.name,
          type: 'manual' as const,
          country: branchAddress.country,
          isAssociated: true,
          branchHolidayId: h.id,
        })),
      ].sort((a, b) => a.date.getTime() - b.date.getTime());

      const branchAssociatedHolidays: CombinedHoliday[] = [
        ...countryHolidaysWithStatus
          .filter((h) => h.isAssociated)
          .map((h) => ({
            id: h.id,
            date: h.date,
            name: h.name,
            type: 'country' as const,
            country: h.country,
            province: h.province,
            description: h.description,
            holidayType: h.holidayType,
            isAssociated: true,
            branchHolidayId: h.branchHolidayId,
          })),
        ...formattedManualHolidays.map((h) => ({
          id: h.id,
          date: h.date,
          name: h.name,
          type: 'manual' as const,
          country: branchAddress.country,
          isAssociated: true,
          branchHolidayId: h.id,
        })),
      ];

      return {
        country: branchAddress.country,
        year: year,
        countryHolidays: countryHolidaysWithStatus,
        branchManualHolidays: formattedManualHolidays,
        allHolidays: allHolidays,
        branchAssociatedHolidays: branchAssociatedHolidays,
      };
    } catch (error: any) {
      console.error('❌ Error in getBranchHolidays:', error);
      throw new Error(`Failed to fetch branch holidays: ${error.message}`);
    }
  }

 static async isHolidayForBranch(branchId: string, date: Date) {
  try {
    const branchHoliday = await db.orm.public.BranchHoliday
      .where({
        branchId,
        isActive: true,
      })
      .where((bh) => bh.date.eq(date))
      .first();

    return { isHoliday: !!branchHoliday, holiday: branchHoliday };
  } catch (error: any) {
    throw new Error(`Failed to check holiday status: ${error.message}`);
  }
}
}
