// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { safeParam } from '../../../../express-helpers';

// interface CountryHolidayWithStatus {
//   id: string;
//   date: Date;
//   name: string;
//   country: string;
//   province: string | null;
//   description: string | null;
//   holidayType: string | null;
//   isAssociated: boolean;
//   branchHolidayId: string | null;
//   associatedAt: Date | null;
// }

// interface ManualBranchHoliday {
//   id: string;
//   date: Date;
//   name: string;
//   isManual: boolean;
//   createdAt: Date;
// }

// interface BranchHolidaysResponse {
//   country: string;
//   year?: number;
//   countryHolidays: CountryHolidayWithStatus[];
//   branchManualHolidays: ManualBranchHoliday[];
//   allHolidays: any[];
//   branchAssociatedHolidays: any[];
// }

// export const updateHolidate: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const branchId = safeParam(req.params['branchId']);

//     const { updates } = req.body;
//     const results = [];
//     const prisma = await getPrisma();
//     const branchAddress = await prisma.branchAddress.findFirst({
//       where: { branchId, isActive: true },
//       select: { isoCode: true, country: true },
//     });

//     const branchCountryCode = branchAddress?.isoCode || 'US';
//     const branchCountryName = branchAddress?.country || 'United States';

//     if (!updates || !Array.isArray(updates)) {
//       console.error('❌ Invalid updates payload');
//       res.status(400).json({
//         success: false,
//         error: 'Updates must be an array',
//       });
//       return;
//     }

//     for (const [index, update] of updates.entries()) {
//       try {
//         let result;

//         switch (update.action) {
//           case 'create': {
//             let createData: any = {
//               branchId,
//               isActive: true,
//             };

//             if (update.holidayId) {
//               const countryHoliday = await prisma.holiday.findUnique({
//                 where: { id: update.holidayId },
//               });

//               if (!countryHoliday) {
//                 throw new Error(`Country holiday with ID ${update.holidayId} not found`);
//               }

//               createData = {
//                 ...createData,
//                 holidayId: update.holidayId,
//                 date: countryHoliday.date,
//                 name: countryHoliday.name,
//               };
//             } else if (update.name && update.date) {
//               createData = {
//                 ...createData,
//                 date: new Date(update.date),
//                 name: update.name,
//               };
//             } else {
//               throw new Error(
//                 'Missing required fields: either holidayId or (name and date) must be provided',
//               );
//             }

//             result = await prisma.branchHoliday.create({
//               data: createData,
//               include: {
//                 holiday: true,
//                 branch: true,
//               },
//             });
//             break;
//           }

//           case 'update': {
//             const updateData: any = {
//               isActive: update.isActive !== undefined ? update.isActive : true,
//             };

//             if (update.date) {
//               updateData.date = new Date(update.date);
//             }
//             if (update.name) {
//               updateData.name = update.name;
//             }

//             result = await prisma.branchHoliday.update({
//               where: { id: update.branchHolidayId },
//               data: updateData,
//               include: {
//                 holiday: true,
//                 branch: true,
//               },
//             });
//             break;
//           }

//           case 'delete': {
//             result = await prisma.branchHoliday.update({
//               where: { id: update.branchHolidayId },
//               data: { isActive: false },
//               include: {
//                 holiday: true,
//                 branch: true,
//               },
//             });
//             break;
//           }

//           default: {
//             console.warn('⚠️ Unknown action received:', update.action);
//             result = {
//               success: false,
//               error: `Unknown action: ${update.action}`,
//               update,
//             };
//             break;
//           }
//         }

//         results.push(result);
//       } catch (error: any) {
//         console.error('\n❌ ERROR PROCESSING UPDATE');
//         console.error('📦 Failed update:', update);
//         console.error('💥 Error message:', error?.message);
//         console.error('📚 Error stack:', error?.stack);

//         results.push({
//           success: false,
//           error: error.message,
//           update,
//         });
//       }
//     }

//     // 1. Get all country holidays
//     const allCountryHolidays = await prisma.holiday.findMany({
//       where: {
//         country: branchCountryCode,
//         isActive: true,
//         holidayType: 'National holiday',
//       },
//       orderBy: {
//         date: 'asc',
//       },
//     });

//     // 2. Get all branch holidays (associated)
//     const branchHolidays = await prisma.branchHoliday.findMany({
//       where: {
//         branchId: branchId,
//         isActive: true,
//       },
//       include: {
//         holiday: true,
//       },
//     });

//     // 3. Create a map of associated holidays
//     const associatedHolidayMap = new Map<string, any>();
//     const branchManualHolidays: ManualBranchHoliday[] = [];

//     for (const bh of branchHolidays) {
//       if (bh.holidayId) {
//         associatedHolidayMap.set(bh.holidayId, {
//           branchHolidayId: bh.id,
//           associatedAt: bh.createdAt,
//         });
//       } else {
//         // Manual holidays (no holidayId)
//         branchManualHolidays.push({
//           id: bh.id,
//           date: bh.date,
//           name: bh.name,
//           isManual: true,
//           createdAt: bh.createdAt,
//         });
//       }
//     }

//     // 4. Build country holidays with association status
//     const countryHolidaysWithStatus: CountryHolidayWithStatus[] = allCountryHolidays.map(
//       (holiday) => {
//         const associated = associatedHolidayMap.get(holiday.id);
//         return {
//           id: holiday.id,
//           date: holiday.date,
//           name: holiday.name,
//           country: holiday.country,
//           province: holiday.province,
//           description: holiday.description,
//           holidayType: holiday.holidayType,
//           isAssociated: !!associated,
//           branchHolidayId: associated?.branchHolidayId || null,
//           associatedAt: associated?.associatedAt || null,
//         };
//       },
//     );

//     // 5. Build combined holidays for display
//     const allHolidays = [
//       ...countryHolidaysWithStatus.map((h) => ({
//         id: h.id,
//         date: h.date,
//         name: h.name,
//         type: 'country' as const,
//         country: h.country,
//         province: h.province,
//         description: h.description,
//         holidayType: h.holidayType,
//         isAssociated: h.isAssociated,
//         branchHolidayId: h.branchHolidayId,
//       })),
//       ...branchManualHolidays.map((h) => ({
//         id: h.id,
//         date: h.date,
//         name: h.name,
//         type: 'manual' as const,
//         country: branchCountryName,
//         isAssociated: true,
//         branchHolidayId: h.id,
//       })),
//     ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

//     // 6. Build associated holidays (only associated ones)
//     const branchAssociatedHolidays = allHolidays.filter((h) => h.isAssociated);

//     // 7. Prepare the response matching the getBranchHolidays structure
//     const responseData: BranchHolidaysResponse = {
//       country: branchCountryName,
//       countryHolidays: countryHolidaysWithStatus,
//       branchManualHolidays: branchManualHolidays,
//       allHolidays: allHolidays,
//       branchAssociatedHolidays: branchAssociatedHolidays,
//     };

//     // Return the complete holiday data structure
//     res.json(responseData);
//   } catch (error: any) {
//     console.error('\n==============================');
//     console.error('💥 FATAL ERROR IN updateHolidate');
//     console.error('==============================');
//     console.error('❌ Error message:', error?.message);
//     console.error('📚 Stack trace:', error?.stack);

//     res.status(500).json({
//       success: false,
//       error: 'Failed to update branch holidays',
//       details: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };
