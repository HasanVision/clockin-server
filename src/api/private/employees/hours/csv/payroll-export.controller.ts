// import { Request, Response } from 'express';
// import { Locale } from '../../../components/notifications/getProcessor/shift-attendance.generator';
// import { ExcelGeneratorUtil } from './excel-generator.util';
// import { getEmployeePayCycleData } from '../payCylce';
// import { ExcelPayrollData } from './excel.types';
// import { safeParam } from '../../../../express-helpers';

// export class PayrollExportController {
//   static async exportToExcel(req: Request, res: Response): Promise<void> {
//     try {
//       const employeeId = safeParam(req.params['employeeId']);
//       const selectedPayDateId = safeParam(req.params['selectedPayDateId']);

//       if (!employeeId) {
//         res.status(400).json({
//           success: false,
//           error: 'Employee ID is required',
//         });
//         return;
//       }

//       if (!selectedPayDateId) {
//         res.status(400).json({
//           success: false,
//           error: 'Pay Date ID is required',
//         });
//         return;
//       }

//       const locale = (req.locale || req.query['locale'] || 'en') as Locale;
//       const identifier = { employeeId };
//       const payrollData = await getEmployeePayCycleData(identifier, selectedPayDateId);

//       if (!payrollData?.shift?.length) {
//         res.status(404).json({
//           success: false,
//           error: 'No payroll data found for the specified criteria',
//         });
//         return;
//       }

//       const excelData = PayrollExportController.formatPayrollDataForExport(payrollData);
//       const excelBuffer = await ExcelGeneratorUtil.generatePayrollExcel(excelData, locale);
//       const filename = PayrollExportController.generateFilename(payrollData);

//       res.set({
//         'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//         'Content-Disposition': `attachment; filename="${filename}"`,
//         'Content-Length': excelBuffer.length,
//         'Cache-Control': 'no-cache',
//       });

//       res.send(excelBuffer);
//     } catch (error) {
//       console.error('[PayrollExportController] Excel export error:', error);
//       res.status(500).json({
//         success: false,
//         error: 'Failed to generate Excel file',
//         details: error instanceof Error ? error.message : 'Unknown error',
//       });
//     }
//   }

//   private static formatPayrollDataForExport(payrollData: any): ExcelPayrollData {
//     const { employee, payDateDetails, shift, summary, insights, calculationBreakdown, timezone } =
//       payrollData;

//     return {
//       employee: {
//         name: employee?.fullName || 'Employee',
//         firstName: employee?.firstName || '',
//         lastName: employee?.lastName || '',
//         id: employee?.id || 'unknown',
//       },
//       payPeriod: {
//         startDate: payDateDetails?.startsOn || new Date(),
//         endDate: payDateDetails?.endsOn || new Date(),
//       },
//       shifts: shift || [],
//       summary: summary || {},
//       currency: shift?.[0]?.payData?.Currency || 'USD',
//       insights,
//       calculationBreakdown,
//       timezone,
//     };
//   }

//   private static generateFilename(payrollData: any): string {
//     const employeeName = payrollData.employee?.fullName || 'employee';
//     const startDate = payrollData.payDateDetails?.startsOn
//       ? new Date(payrollData.payDateDetails.startsOn).toISOString().split('T')[0]
//       : 'unknown';
//     const endDate = payrollData.payDateDetails?.endsOn
//       ? new Date(payrollData.payDateDetails.endsOn).toISOString().split('T')[0]
//       : 'unknown';

//     const sanitizedName = employeeName.toLowerCase().replace(/[^a-z0-9]/g, '-');
//     return `payroll-${sanitizedName}-${startDate}-${endDate}.xlsx`;
//   }
// }
