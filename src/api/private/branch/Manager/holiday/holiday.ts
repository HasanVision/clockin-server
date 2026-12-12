// // utils/branchHolidayUtils.ts
// import { getPrisma } from 'src/db/prisma.service';

// export interface CountryHolidayWithStatus {
//   id: string;
//   date: Date;
//   name: string;
//   country: string;
//   province?: string | null;
//   description?: string | null;
//   holidayType?: string | null;
//   isAssociated: boolean; // Whether this holiday is already added to the branch
//   branchHolidayId?: string | null; // Reference to BranchHoliday if associated
//   associatedAt?: Date | null; // When it was associated with the branch
// }

// export interface ManualBranchHoliday {
//   id: string;
//   date: Date;
//   name: string;
//   isManual: true;
//   createdAt: Date;
// }

// export interface BranchHolidaysResponse {
//   country: string;
//   year?: number;
//   countryHolidays: CountryHolidayWithStatus[]; // All country holidays with association status
//   branchManualHolidays: ManualBranchHoliday[]; // Custom holidays added manually to branch
//   allHolidays: CombinedHoliday[]; // All holidays (country + manual) for easy display
//   branchAssociatedHolidays: CombinedHoliday[];
// }

// export interface CombinedHoliday {
//   id: string;
//   date: Date;
//   name: string;
//   type: 'country' | 'manual';
//   country: string;
//   province?: string | null;
//   description?: string | null;
//   holidayType?: string | null;
//   isAssociated: boolean;
//   branchHolidayId?: string | null;
// }

// export class BranchHolidayUtil {
//   /**
//    * Get all holidays for a branch with association status
//    * This shows ALL country holidays + branch manual holidays
//    * User can see which holidays are already added and add missing ones
//    */
//   static async getBranchHolidays(
//     branchId: string,

//     year?: number,
//   ): Promise<BranchHolidaysResponse> {
//     try {
//       const prisma = await getPrisma();
//       // 1. Get branch address to determine country
//       const branchAddress = await prisma.branchAddress.findFirst({
//         where: { branchId: branchId, isActive: true },
//         select: {
//           country: true,
//           state: true,
//           city: true,
//           isoCode: true,
//         },
//       });

//       if (!branchAddress) {
//         console.warn(`⚠️ No address found for branch ${branchId}, returning empty holidays`);
//         return {
//           country: '',
//           year: year,
//           countryHolidays: [],
//           branchManualHolidays: [],
//           allHolidays: [],
//           branchAssociatedHolidays: [],
//         };
//       }

//       // 2. Build date filter for year
//       let dateFilter = {};
//       if (year) {
//         const startDate = new Date(year, 0, 1);
//         const endDate = new Date(year, 11, 31, 23, 59, 59);
//         dateFilter = {
//           date: {
//             gte: startDate,
//             lte: endDate,
//           },
//         };
//       }

//       const allCountryHolidays = await prisma.holiday.findMany({
//         where: {
//           country: branchAddress.isoCode,
//           isActive: true,
//           holidayType: 'National holiday',
//           ...dateFilter,
//         },
//         select: {
//           id: true,
//           name: true,
//           date: true,
//           country: true,
//           holidayType: true,
//           province: true,
//         },
//         orderBy: {
//           date: 'asc',
//         },
//       });

//       // 4. Fetch already associated branch holidays
//       const associatedBranchHolidays = await prisma.branchHoliday.findMany({
//         where: {
//           branchId: branchId,
//           isActive: true,
//           ...dateFilter,
//         },
//         include: {
//           holiday: true, // Include the original holiday data
//         },
//         orderBy: {
//           date: 'asc',
//         },
//       });

//       // 5. Fetch manual branch holidays (custom holidays not from country list)
//       const manualBranchHolidays = await prisma.branchHoliday.findMany({
//         where: {
//           branchId: branchId,
//           isActive: true,
//           holidayId: null, // Manual holidays don't have a reference to Holiday model
//           ...dateFilter,
//         },
//         orderBy: {
//           date: 'asc',
//         },
//       });

//       // 6. Create a map of associated holidays for quick lookup
//       const associatedHolidayMap = new Map<string, any>();
//       for (const bh of associatedBranchHolidays) {
//         if (bh.holidayId) {
//           associatedHolidayMap.set(bh.holidayId, {
//             branchHolidayId: bh.id,
//             associatedAt: bh.createdAt,
//           });
//         }
//       }

//       // 7. Build country holidays with association status
//       const countryHolidaysWithStatus: CountryHolidayWithStatus[] = allCountryHolidays.map(
//         (holiday) => {
//           const associated = associatedHolidayMap.get(holiday.id);
//           return {
//             id: holiday.id,
//             date: holiday.date,
//             name: holiday.name,
//             country: holiday.country,
//             province: holiday.province,
//             holidayType: holiday.holidayType,
//             isAssociated: !!associated,
//             branchHolidayId: associated?.branchHolidayId || null,
//             associatedAt: associated?.associatedAt || null,
//           };
//         },
//       );

//       // 8. Format manual branch holidays
//       const formattedManualHolidays: ManualBranchHoliday[] = manualBranchHolidays.map((bh) => ({
//         id: bh.id,
//         date: bh.date,
//         name: bh.name,
//         isManual: true,
//         createdAt: bh.createdAt,
//       }));

//       // 9. Create combined list for easy display
//       const allHolidays: CombinedHoliday[] = [
//         ...countryHolidaysWithStatus.map((h) => ({
//           id: h.id,
//           date: h.date,
//           name: h.name,
//           type: 'country' as const,
//           country: h.country,
//           province: h.province,
//           description: h.description,
//           holidayType: h.holidayType,
//           isAssociated: h.isAssociated,
//           branchHolidayId: h.branchHolidayId,
//         })),
//         ...formattedManualHolidays.map((h) => ({
//           id: h.id,
//           date: h.date,
//           name: h.name,
//           type: 'manual' as const,
//           country: branchAddress.country,
//           isAssociated: true,
//           branchHolidayId: h.id,
//         })),
//       ].sort((a, b) => a.date.getTime() - b.date.getTime());

//       const branchAssociatedHolidays: CombinedHoliday[] = [
//         ...countryHolidaysWithStatus
//           .filter((h) => h.isAssociated)
//           .map((h) => ({
//             id: h.id,
//             date: h.date,
//             name: h.name,
//             type: 'country' as const,
//             country: h.country,
//             province: h.province,
//             description: h.description,
//             holidayType: h.holidayType,
//             isAssociated: true,
//             branchHolidayId: h.branchHolidayId,
//           })),
//         ...formattedManualHolidays.map((h) => ({
//           id: h.id,
//           date: h.date,
//           name: h.name,
//           type: 'manual' as const,
//           country: branchAddress.country,
//           isAssociated: true,
//           branchHolidayId: h.id,
//         })),
//       ];

//       return {
//         country: branchAddress.country,
//         year: year,
//         countryHolidays: countryHolidaysWithStatus,
//         branchManualHolidays: formattedManualHolidays,
//         allHolidays: allHolidays,
//         branchAssociatedHolidays: branchAssociatedHolidays,
//       };
//     } catch (error: any) {
//       console.error('❌ Error in getBranchHolidays:', error);
//       throw new Error(`Failed to fetch branch holidays: ${error.message}`);
//     }
//   }

//   static async isHolidayForBranch(branchId: string, date: Date) {
//     try {
//       const prisma = await getPrisma();
//       const branchHoliday = await prisma.branchHoliday.findFirst({
//         where: {
//           branchId,
//           date: { equals: date },
//           isActive: true,
//         },
//       });

//       return { isHoliday: !!branchHoliday, holiday: branchHoliday };
//     } catch (error: any) {
//       throw new Error(`Failed to check holiday status: ${error.message}`);
//     }
//   }
// }
