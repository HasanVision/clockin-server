// // controllers/payroll.controller.ts

// import { Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import {
//   PayrollStatus,
//   WageSystem,
//   DisbursementType,
//   BonusType,
//   DeductionType,
// } from '@prisma/client';

// interface ProcessPayrollRequest {
//   paymentDate: Date;
//   wageSystem: WageSystem;
//   hourlyWage: number | null;
//   monthlyWage: number | null;
//   regularHours: number;
//   overtimeHours: number;
//   doubleTimeHours: number;
//   holidayHours: number;
//   regularPay: number;
//   overtimePay: number;
//   doubleTimePay: number;
//   grossPay: number;
//   disbursementType: DisbursementType;
//   partialAmount: number | null;
//   bonuses: Array<{
//     type: BonusType; // Changed from string to BonusType
//     name: string;
//     amount: number;
//     description?: string;
//   }>;
//   deductions: Array<{
//     type: DeductionType; // Changed from string to DeductionType
//     name: string;
//     amount: number;
//     description?: string;
//   }>;
//   notes: string;
//   payDateId: string;
//   employeeId: string;
// }

// export async function processPayroll(req: Request, res: Response): Promise<void> {
//   const startTime = Date.now();
//   console.log('\n' + '='.repeat(80));
//   console.log('📝 [processPayroll] Started processing');
//   console.log('='.repeat(80));

//   try {
//     const {
//       paymentDate,
//       wageSystem,
//       hourlyWage,
//       monthlyWage,
//       regularHours,
//       overtimeHours,
//       doubleTimeHours,
//       holidayHours,
//       regularPay,
//       overtimePay,
//       doubleTimePay,
//       grossPay,
//       disbursementType,
//       partialAmount,
//       bonuses,
//       deductions,
//       notes,
//       payDateId,
//       employeeId,
//     } = req.body as ProcessPayrollRequest;

//     // ============================================
//     // VALIDATION
//     // ============================================

//     console.log('📋 [Validation] Checking request data...');

//     if (!paymentDate) {
//       console.error('❌ [Validation] Missing paymentDate');
//       res.status(400).json({
//         success: false,
//         message: 'Payment date is required',
//       });
//       return;
//     }

//     if (!employeeId) {
//       console.error('❌ [Validation] Missing employeeId');
//       res.status(400).json({
//         success: false,
//         message: 'Employee ID is required',
//       });
//       return;
//     }

//     if (!payDateId) {
//       console.error('❌ [Validation] Missing payDateId');
//       res.status(400).json({
//         success: false,
//         message: 'Pay date ID is required',
//       });
//       return;
//     }
//     const prisma = await getPrisma();
//     // Verify employee exists
//     const employee = await prisma['employee'].findUnique({
//       where: { id: employeeId },
//       select: { id: true, profileId: true },
//     });

//     if (!employee) {
//       console.error(`❌ [Validation] Employee not found: ${employeeId}`);
//       res.status(404).json({
//         success: false,
//         message: 'Employee not found',
//       });
//       return;
//     }

//     // Verify payDate exists and is not processed
//     const payDate = await prisma['payDate'].findUnique({
//       where: { id: payDateId },
//       select: { id: true, status: true },
//     });

//     if (!payDate) {
//       console.error(`❌ [Validation] Pay date not found: ${payDateId}`);
//       res.status(404).json({
//         success: false,
//         message: 'Pay date not found',
//       });
//       return;
//     }

//     // ============================================
//     // CALCULATIONS
//     // ============================================

//     console.log('🧮 [Calculations] Calculating payroll...');

//     // Calculate total bonuses and deductions
//     const totalBonuses = bonuses.reduce((sum, b) => sum + (b.amount || 0), 0);
//     const totalDeductions = deductions.reduce((sum, d) => sum + (d.amount || 0), 0);

//     // Calculate net pay
//     let netPay = grossPay + totalBonuses - totalDeductions;

//     // Apply partial payment if applicable
//     if (disbursementType === 'PARTIAL' && partialAmount) {
//       netPay = Math.min(partialAmount, netPay);
//     }

//     // Ensure net pay is not negative
//     netPay = Math.max(0, netPay);

//     console.log(
//       `💰 [Calculations] Gross: ${grossPay}, Bonuses: ${totalBonuses}, Deductions: ${totalDeductions}, Net: ${netPay}`,
//     );

//     // ============================================
//     // CREATE PAYROLL
//     // ============================================

//     console.log('💾 [Database] Creating payroll record...');

//     const payroll = await prisma['$transaction'](async (tx) => {
//       // 1. Create the payroll
//       const newPayroll = await tx.payroll.create({
//         data: {
//           paymentDate: new Date(paymentDate),
//           status: PayrollStatus.CALCULATED,
//           wageSystem: wageSystem,
//           hourlyWage: hourlyWage,
//           monthlyWage: monthlyWage,
//           disbursementType: disbursementType,
//           partialAmount: disbursementType === 'PARTIAL' ? partialAmount : null,
//           regularHours: regularHours,
//           overtimeHours: overtimeHours,
//           doubleTimeHours: doubleTimeHours,
//           holidayHours: holidayHours,
//           regularPay: regularPay,
//           overtimePay: overtimePay,
//           doubleTimePay: doubleTimePay,
//           grossPay: grossPay,
//           totalBonuses: totalBonuses,
//           totalDeductions: totalDeductions,
//           netPay: netPay,
//           notes: notes || null,
//           payDateId: payDateId,
//           employeeId: employeeId,
//         },
//       });

//       console.log(`✅ [Database] Payroll created: ${newPayroll.id}`);

//       // 2. Create bonuses with proper enum casting
//       if (bonuses && bonuses.length > 0) {
//         console.log(`📝 [Database] Creating ${bonuses.length} bonuses...`);
//         await tx.payrollBonus.createMany({
//           data: bonuses.map((bonus) => ({
//             payrollId: newPayroll.id,
//             employeeId: employeeId,
//             type: bonus.type as BonusType, // Cast to BonusType enum
//             name: bonus.name,
//             amount: bonus.amount,
//             description: bonus.description || null,
//           })),
//         });
//         console.log(`✅ [Database] Bonuses created`);
//       }

//       // 3. Create deductions with proper enum casting
//       if (deductions && deductions.length > 0) {
//         console.log(`📝 [Database] Creating ${deductions.length} deductions...`);
//         await tx.payrollDeduction.createMany({
//           data: deductions.map((deduction) => ({
//             payrollId: newPayroll.id,
//             employeeId: employeeId,
//             type: deduction.type as DeductionType, // Cast to DeductionType enum
//             name: deduction.name,
//             amount: deduction.amount,
//             description: deduction.description || null,
//           })),
//         });
//         console.log(`✅ [Database] Deductions created`);
//       }

//       // 5. Return the complete payroll with relations
//       return await tx.payroll.findUnique({
//         where: { id: newPayroll.id },
//         include: {
//           bonuses: true,
//           deductions: true,
//           employee: {
//             include: {
//               profile: {
//                 include: {
//                   user: true,
//                 },
//               },
//             },
//           },
//           payDate: true,
//         },
//       });
//     });

//     const totalDuration = Date.now() - startTime;
//     console.log(`✅ [processPayroll] Processing complete in ${totalDuration}ms`);
//     console.log('='.repeat(80) + '\n');

//     res.status(201).json({
//       success: true,
//       message: 'Payroll processed successfully',
//       data: payroll,
//     });
//   } catch (error) {
//     const duration = Date.now() - startTime;
//     console.error('\n' + '='.repeat(80));
//     console.error('❌ [processPayroll] ERROR OCCURRED');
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
//       message: 'Failed to process payroll',
//       error: error instanceof Error ? error.message : 'Unknown error',
//     });
//   }
// }
