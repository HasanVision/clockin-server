// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// export const saveCurrencyPreference: RequestHandler = async (req, res) => {
//   try {
//     const prisma = await getPrisma();
//     const userId = req.userId;
//     const currencyCode = req.body.currencyCode || req.body.code;

//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         error: 'User not authenticated',
//       });
//     }

//     if (!currencyCode) {
//       return res.status(400).json({
//         success: false,
//         error: 'Currency code is required',
//       });
//     }

//     // Verify currency exists
//     const currency = await prisma.currencyConfig.findUnique({
//       where: { code: currencyCode },
//     });

//     if (!currency) {
//       return res.status(404).json({
//         success: false,
//         error: 'Currency not found or not available',
//       });
//     }

//     // Get business with branches and employees
//     const business = await prisma.business.findFirst({
//       where: { userId },
//       include: {
//         Branches: {
//           include: {
//             employee: {
//               include: {
//                 payData: {
//                   where: { status: 'CURRENT' },
//                   select: {
//                     id: true,
//                     Currency: true,
//                     employeeId: true,
//                     wageSystem: true,
//                     hourlyWage: true,
//                     monthlySalaray: true,
//                     initialWeeklyHours: true,
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });

//     if (!business) {
//       return res.status(404).json({
//         success: false,
//         error: 'Business not found for this user',
//       });
//     }

//     // Check if currency is already locked
//     if (business.currencyLockedAt) {
//       return res.status(400).json({
//         success: false,
//         error: 'Currency is already locked and cannot be changed',
//       });
//     }

//     // Collect all pay data records
//     const allPayDataRecords: any[] = [];

//     for (const branch of business.Branches) {
//       for (const employee of branch.employee) {
//         if (employee.payData && employee.payData.length > 0) {
//           allPayDataRecords.push(...employee.payData);
//         }
//       }
//     }

//     // Update in transaction
//     const result = await prisma.$transaction(async (tx) => {
//       // Update business currency
//       const updatedBusiness = await tx.business.update({
//         where: { id: business.id },
//         data: {
//           currencyCode: currencyCode,
//           currencyLockedAt: new Date(),
//           updatedAt: new Date(),
//         },
//         select: {
//           id: true,
//           businessName: true,
//           currencyCode: true,
//           currencyLockedAt: true,
//           currency: {
//             select: {
//               code: true,
//               symbol: true,
//               name: true,
//               precision: true,
//               locale: true,
//             },
//           },
//         },
//       });

//       // Update pay data records
//       let updatedPayDataCount = 0;
//       let skippedCount = 0;
//       const failedUpdates: any[] = [];

//       for (const payData of allPayDataRecords) {
//         try {
//           if (payData.Currency === currencyCode) {
//             skippedCount++;
//             continue;
//           }

//           // Update pay data currency
//           await tx.employeePayData.update({
//             where: { id: payData.id },
//             data: {
//               Currency: currencyCode,
//               updatedAt: new Date(),
//             },
//           });

//           // Create history record with all required fields
//           await tx.employeePayDataHistory.create({
//             data: {
//               payDataId: payData.id,
//               employeeId: payData.employeeId,
//               changedBy: userId,
//               changedAt: new Date(),
//               reason: 'BUSINESS_CURRENCY_UPDATE',
//               changeType: 'UPDATE',
//               currency: currencyCode,
//               oldCurrency: payData.Currency,
//               wageSystem: payData.wageSystem,
//               oldWageSystem: payData.wageSystem,
//               hourlyWage: payData.hourlyWage,
//               oldHourlyWage: payData.hourlyWage,
//               monthlySalary: payData.monthlySalaray,
//               oldMonthlySalary: payData.monthlySalaray,
//               weeklyHours: payData.initialWeeklyHours,
//               oldWeeklyHours: payData.initialWeeklyHours,
//               effectiveDate: new Date(),
//               notes: `Currency updated from ${payData.Currency} to ${currencyCode} due to business preference change`,
//             },
//           });

//           updatedPayDataCount++;
//         } catch (error) {
//           console.error(`Failed to update pay data ${payData.id}:`, error);
//           failedUpdates.push({
//             payDataId: payData.id,
//             employeeId: payData.employeeId,
//             error: error instanceof Error ? error.message : 'Unknown error',
//           });
//         }
//       }

//       return {
//         business: updatedBusiness,
//         currency,
//         updatedPayDataCount,
//         skippedCount,
//         failedUpdates,
//         totalPayDataRecords: allPayDataRecords.length,
//         branchesCount: business.Branches.length,
//       };
//     });

//     const response = {
//       id: business.id,
//       isCompleted: business.isCompleted,
//       businessName: business.businessName,
//       businessDescription: business.businessDescription,
//       registrationNo: business.registrationNo,
//       dateOfRegistration: business.dateOfRegistration,
//       currency: currency,
//       country: business.countryCode,
//       currencyLockedAt: business.currencyLockedAt,
//     };

//     return res.status(200).json(response);
//   } catch (error) {
//     console.error('Error in saveCurrencyPreference:', error);
//     return res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//     });
//   }
// };
