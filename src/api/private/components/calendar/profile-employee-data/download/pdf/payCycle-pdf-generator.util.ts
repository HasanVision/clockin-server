// // pdf-generator.util.ts
// import { PayrollPdfData } from './pdf.types';
// import { Locale } from '../../../../notifications/getProcessor/shift-attendance.generator';
// import { debugFontLocations, setupFonts, setupPdfDocument } from './font.utils';
// import { createLayoutHelpers } from './layout-helpers';
// import { PDF_MESSAGES } from './pdf-messages.config';
// import { drawHeader } from './header.component';
// import { drawSummarySection } from './summary.component';
// import { drawShiftDetails } from './shift-details.component';
// import { drawFooter } from './footer.component';

// export class PdfGeneratorUtil {
//   static async generatePayrollPdf(
//     data: PayrollPdfData,
//     locale: Locale = 'en'
//   ): Promise<Buffer> {
//     const supportedLocales: Locale[] = ['en', 'ar', 'fr', 'de', 'tr', 'es'];
//     const effectiveLocale = supportedLocales.includes(locale) ? locale : 'en';
//     const isRTL = effectiveLocale === 'ar';

//     if (effectiveLocale === 'tr') {
//       debugFontLocations();
//     }

//     const { pdfDoc, page, width, height } = await setupPdfDocument();
//     const { font, bold } = await setupFonts(pdfDoc, isRTL, effectiveLocale);

//     const margin = 50;
//     const contentWidth = width - margin * 2;
//     const y = height - margin;

//     const context = {
//       pdfDoc,
//       page,
//       width,
//       height,
//       margin,
//       contentWidth,
//       y,
//       font,
//       bold,
//     };

//     const helpers = createLayoutHelpers(context, isRTL);
//     const messages = PDF_MESSAGES[effectiveLocale];

//     // Header
//     context.y = drawHeader(context, helpers, messages, data, isRTL);

//     // Summary
//     context.y = drawSummarySection(context, helpers, messages, data, isRTL);

//     // Shift details table (may add pages)
//     context.y = drawShiftDetails(context, helpers, messages, data, isRTL);

//     // Footer (uses current y but is mostly fixed at bottom anyway)
//     drawFooter(context, helpers, messages, isRTL);

//     const pdfBytes = await pdfDoc.save();
//     return Buffer.from(pdfBytes);
//   }

//   static formatPayrollData(payrollData: any): PayrollPdfData {
//     const shifts = payrollData.shift || [];
//     const summary = payrollData.summary || {};
//     const payDateDetails = payrollData.payDateDetails || {};
//     const employeeInfo = payrollData.employeeInfo || {};

//     const currency = shifts[0]?.payData?.Currency || 'unknown';
//     const employeeName = employeeInfo.name || 'Employee';

//     return {
//       employee: {
//         name: employeeName,
//         id: payDateDetails.employeeId || 'unknown',
//       },
//       payPeriod: {
//         startDate: payDateDetails.startsOn || new Date().toISOString(),
//         endDate: payDateDetails.endsOn || new Date().toISOString(),
       
//       },
//       shifts: shifts.map((shift: any) => ({
//         startTime: shift.startTime || new Date().toISOString(),
//         endTime: shift.endTime || null,
//         shiftType: shift.shiftType || 'regular',
//         grossShiftDurationMinutes: shift.grossShiftDurationMinutes || 0,
//         netShiftDurationHours: shift.netShiftDurationHours || 0,
//         regularHours: shift.regularHours || 0,
//         overtimeHours: shift.overtimeHours || 0,
//         doubleTimeHours: shift.doubleTimeHours || 0,
//         earnings: shift.earnings || 0,
//         overtimeEarnings: shift.overtimeEarnings || 0,
//         totalEarnings: shift.totalEarnings || 0,
//         timelinessScore: shift.timelinessScore || 0,
//         ISOWeekNumber: shift.ISOWeekNumber || 0,
//         isHoliday: shift.isHoliday || false,
//         timezone: shift.timezone,
//       })),
//       summary: {
//         totalShifts: summary.totalShifts || 0,
//         totalNetDurationHours: summary.totalNetDurationHours || 0,
//         totalRegularHours: summary.totalRegularHours || 0,
//         totalOvertimeHours: summary.totalOvertimeHours || 0,
//         totalDoubleTimeHours: summary.totalDoubleTimeHours || 0,
//         totalEarnings: summary.totalEarnings || 0,
//         averageTimelinessScore: summary.averageTimelinessScore || 0,
//         weeklyBreakdown: summary.weeklyBreakdown || [],
//       },
//       currency,
//     };
//   }
// }
