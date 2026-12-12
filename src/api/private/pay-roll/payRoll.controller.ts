// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { CurrencyInfo, formatCurrencyAmount } from '../busniessDashboard/currency/currency.util';

// type BusinessStatsQuery = {
//   startDate?: string;
//   endDate?: string;
//   branchId?: string;
//   employeeId?: string;
// };
// interface PayrollStats {
//   totalEmployees: number;
//   totalBranches: number;
//   totalPayDates: number;
//   totalPayrolls: number;
//   totalNetPay: number;
//   totalBonuses: number;
//   totalDeductions: number;
//   // ✅ Formatted versions
//   totalNetPayFormatted: string;
//   totalBonusesFormatted: string;
//   totalDeductionsFormatted: string;
// }

// interface BranchSummary {
//   branchId: string;
//   branchName: string;
//   branchCode: string;
//   employeeCount: number;
//   payDateCount: number;
//   payrollCount: number;
//   totalNetPay: number;
//   currency: string;
//   // ✅ Formatted versions
//   totalNetPayFormatted: string;
// }

// interface DateRangeInfo {
//   earliestStart: string | null;
//   latestEnd: string | null;
//   totalDays: number;
//   activePayDates: number;
//   futurePayDates: number;
//   passedPayDates: number;
// }
// export async function payRollController(req: Request, res: Response): Promise<void> {
//   const startTime = Date.now();
//   console.log('\n' + '='.repeat(80));
//   console.log('📝 [payRollController] Started processing');
//   console.log('='.repeat(80));

//   try {
//     const profileId = req.profileId;
//     const { startDate, endDate, branchId, employeeId } = req.query as BusinessStatsQuery;

//     console.log('📋 [Input] Request params:', {
//       profileId,
//       startDate,
//       endDate,
//       branchId: branchId || 'all',
//       employeeId: employeeId || 'all',
//     });

//     const now = new Date();
//     const rangeStart = startDate
//       ? new Date(startDate)
//       : new Date(now.getFullYear(), now.getMonth(), 1);
//     const rangeEnd = endDate ? new Date(endDate) : now;

//     rangeStart.setHours(0, 0, 0, 0);
//     rangeEnd.setHours(23, 59, 59, 999);

//     console.log('📅 [Date Range]', {
//       rangeStart: rangeStart.toISOString(),
//       rangeEnd: rangeEnd.toISOString(),
//     });

//     if (!profileId) {
//       console.error('❌ Unauthorized: No profileId provided');
//       res.status(401).json({ success: false, message: 'Unauthorized' });
//       return;
//     }
//     console.log('✅ [Auth] Profile ID validated');

//     // -------------------------------------------------------
//     // STEP 1: Fetch managed branches
//     // -------------------------------------------------------
//     console.log('🔍 [Step 1] Fetching managed branches...');
//     const branchQueryStart = Date.now();
//     const prisma = await getPrisma();
//     const managedBranches = await prisma.branchManager.findMany({
//       where: {
//         profileId,
//         managerStatus: 'ACTIVE',
//         ...(branchId && branchId !== 'all' ? { branchId } : {}),
//       },
//       select: {
//         branchId: true,
//         branch: {
//           select: {
//             id: true,
//             name: true,
//             branchCode: true,
//             business: { select: { currency: true } },
//             employee: {
//               include: {
//                 profile: {
//                   select: {
//                     profileName: true,
//                     user: { select: { firstName: true, lastName: true } },
//                   },
//                 },
//                 payDates: {
//                   where: {
//                     isActive: true,
//                     status: {
//                       in: ['PASSED', 'CURRENT'],
//                     },
//                   },
//                   orderBy: { startsOn: 'asc' },
//                   include: {
//                     payroll: {
//                       include: {
//                         deductions: true,
//                         bonuses: true,
//                       },
//                     },
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });

//     const branchQueryDuration = Date.now() - branchQueryStart;
//     console.log(`✅ [Step 1] Found ${managedBranches.length} branches in ${branchQueryDuration}ms`);

//     const branchIds = managedBranches.map((item) => item.branchId);

//     if (branchIds.length === 0) {
//       console.warn('⚠️ No branches found for this manager');
//       res.status(200).json({
//         success: true,
//         message: 'No branches found.',
//         data: {
//           branches: [],
//           stats: null,
//           branchSummaries: [],
//           dateRange: null,
//         },
//       });
//       return;
//     }

//     // -------------------------------------------------------
//     // STEP 2: Get currency config
//     // -------------------------------------------------------
//     let currencyConfig: CurrencyInfo | null = null;
//     let businessCurrencyCode = 'USD';

//     if (managedBranches.length > 0 && managedBranches[0].branch?.business?.currency) {
//       const bizCurrency = managedBranches[0].branch.business.currency;
//       currencyConfig = {
//         code: bizCurrency.code,
//         symbol: bizCurrency.symbol,
//         name: bizCurrency.name,
//         precision: bizCurrency.precision,
//         locale: bizCurrency.locale,
//       };
//       businessCurrencyCode = bizCurrency.code;
//     }

//     // ✅ Helper function to format currency using the existing utility
//     const formatCurrency = (amount: number): string => {
//       return formatCurrencyAmount(amount, currencyConfig);
//     };

//     // -------------------------------------------------------
//     // STEP 3: Calculate Stats
//     // -------------------------------------------------------
//     console.log('📊 [Step 3] Calculating statistics...');

//     let allEmployees: any[] = [];
//     let allPayDates: any[] = [];
//     let allPayrolls: any[] = [];
//     const branchSummaries: BranchSummary[] = [];
//     let earliestStart: string | null = null;
//     let latestEnd: string | null = null;
//     let activePayDates = 0;
//     let futurePayDates = 0;
//     let passedPayDates = 0;

//     // Transform and calculate
//     const transformedResponse = managedBranches.map((managedBranch) => {
//       const branch = managedBranch.branch;
//       const employees = branch?.employee || [];
//       const currencyCode = branch?.business?.currency?.code || businessCurrencyCode;

//       allEmployees = [...allEmployees, ...employees];

//       let branchPayDates: any[] = [];
//       let branchPayrolls: any[] = [];
//       let branchNetPay = 0;

//       employees.forEach((emp) => {
//         const payDates = emp.payDates || [];
//         branchPayDates = [...branchPayDates, ...payDates];

//         payDates.forEach((pd) => {
//           const payrolls = pd.payroll || [];
//           branchPayrolls = [...branchPayrolls, ...payrolls];

//           payrolls.forEach((p) => {
//             branchNetPay += p.netPay || 0;
//           });

//           if (pd.startsOn && (!earliestStart || new Date(pd.startsOn) < new Date(earliestStart))) {
//             earliestStart = pd.startsOn.toISOString();
//           }
//           if (pd.endsOn && (!latestEnd || new Date(pd.endsOn) > new Date(latestEnd))) {
//             latestEnd = pd.endsOn.toISOString();
//           }

//           if (pd.status === 'CURRENT') activePayDates++;
//           else if (pd.status === 'FUTURE') futurePayDates++;
//           else if (pd.status === 'PASSED') passedPayDates++;
//         });
//       });

//       allPayDates = [...allPayDates, ...branchPayDates];
//       allPayrolls = [...allPayrolls, ...branchPayrolls];

//       branchSummaries.push({
//         branchId: managedBranch.branchId,
//         branchName: branch?.name || 'Unknown',
//         branchCode: branch?.branchCode || 'N/A',
//         employeeCount: employees.length,
//         payDateCount: branchPayDates.length,
//         payrollCount: branchPayrolls.length,
//         totalNetPay: branchNetPay,
//         currency: currencyCode,
//         totalNetPayFormatted: formatCurrency(branchNetPay),
//       });

//       return {
//         branchId: managedBranch.branchId,
//         branch: branch
//           ? {
//               id: branch.id,
//               name: branch.name,
//               branchCode: branch.branchCode,
//               business: branch.business,
//               employee: employees.map((employee) => ({
//                 id: employee.id,
//                 branchId: employee.branchId,
//                 profileId: employee.profileId,
//                 employmentNo: employee.employmentNo,
//                 isActive: employee.isActive,
//                 payScheduleId: employee.payScheduleId,
//                 profile: employee.profile,
//                 payDates: (employee.payDates || []).map((payDate) => ({
//                   ...payDate,
//                   canBeProcessed: payDate.status === 'PASSED' || payDate.status === 'CURRENT',
//                 })),
//               })),
//             }
//           : null,
//       };
//     });

//     // Calculate overall stats
//     const totalNetPay = allPayrolls.reduce((sum, p) => sum + (p.netPay || 0), 0);
//     const totalBonuses = allPayrolls.reduce((sum, p) => sum + (p.totalBonuses || 0), 0);
//     const totalDeductions = allPayrolls.reduce((sum, p) => sum + (p.totalDeductions || 0), 0);
//     const totalPayrolls = allPayrolls.length;
//     const totalPayDates = allPayDates.length;
//     const totalEmployees = allEmployees.length;
//     const totalBranches = managedBranches.length;

//     const stats: PayrollStats = {
//       totalEmployees,
//       totalBranches,
//       totalPayDates,
//       totalPayrolls,
//       totalNetPay,
//       totalBonuses,
//       totalDeductions,
//       totalNetPayFormatted: formatCurrency(totalNetPay),
//       totalBonusesFormatted: formatCurrency(totalBonuses),
//       totalDeductionsFormatted: formatCurrency(totalDeductions),
//     };

//     const dateRangeInfo: DateRangeInfo = {
//       earliestStart,
//       latestEnd,
//       totalDays:
//         earliestStart && latestEnd
//           ? Math.ceil(
//               (new Date(latestEnd).getTime() - new Date(earliestStart).getTime()) /
//                 (1000 * 60 * 60 * 24),
//             )
//           : 0,
//       activePayDates,
//       futurePayDates,
//       passedPayDates,
//     };

//     console.log('✅ [Step 3] Statistics calculated');
//     console.log(
//       `📊 Stats: ${totalEmployees} employees, ${totalBranches} branches, ${totalPayDates} pay dates, ${totalPayrolls} payrolls`,
//     );
//     console.log(`💰 Total Net Pay: ${formatCurrency(totalNetPay)}`);

//     // -------------------------------------------------------
//     // STEP 4: Return response with stats
//     // -------------------------------------------------------
//     console.log('✅ [payRollController] Processing complete');
//     const totalDuration = Date.now() - startTime;
//     console.log(`⏱️  Total time: ${totalDuration}ms`);
//     console.log('='.repeat(80) + '\n');

//     res.status(200).json({
//       success: true,
//       message: 'Payroll statistics retrieved successfully',
//       data: {
//         branches: transformedResponse,
//         stats: stats,
//         branchSummaries: branchSummaries,
//         dateRange: dateRangeInfo,
//         metadata: {
//           requestedRange: {
//             start: rangeStart.toISOString(),
//             end: rangeEnd.toISOString(),
//           },
//           processedAt: new Date().toISOString(),
//           processingTimeMs: Date.now() - startTime,
//         },
//       },
//     });
//   } catch (error) {
//     const duration = Date.now() - startTime;
//     console.error('\n' + '='.repeat(80));
//     console.error('❌ [payRollController] ERROR OCCURRED');
//     console.error('='.repeat(80));
//     console.error(`⏱️  Failed after ${duration}ms (${(duration / 1000).toFixed(2)}s)`);
//     console.error(
//       `🔥 Error Type: ${error instanceof Error ? error.constructor.name : typeof error}`,
//     );
//     console.error(`🔥 Error Message: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     console.error(`🔥 Error Stack: ${error instanceof Error ? error.stack : 'No stack trace'}`);
//     console.error('='.repeat(80) + '\n');

//     res.status(500).json({
//       success: false,
//       message: 'Failed to retrieve payRollController statistics.',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// }
