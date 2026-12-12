// // controllers/pdf.controller.ts
// import { Request, Response } from 'express';
// import { Locale } from '../../../notifications/getProcessor/shift-attendance.generator';
// import { PdfGeneratorUtil } from './pdf/payCycle-pdf-generator.util';
// import { getEmployeePayCycleData } from '../../../../employees/hours/payCylce';
// import { safeParam } from '../../../../../express-helpers';

// export class PdfController {
//   static async downloadPayrollPdf(req: Request, res: Response): Promise<void> {
//     try {
//       const { selectedProfileId: profileId } = req.auth;
//       // const { selectedPayDateId } = req.params;

//       const selectedPayDateId = safeParam(req.params['selectedPayDateId']);

//       if (!selectedPayDateId) {
//         res.status(401).json({
//           success: false,
//           message: 'selectedPayDateId not authenticated',
//         });
//         return;
//       }

//       const identifier = { profileId };
//       const locale = req.locale as Locale;
//       const timezone = req.timezone;

//       const payrollResult = await getEmployeePayCycleData(identifier, selectedPayDateId);
//       if (!payrollResult.success || !payrollResult.data) {
//         res.status(404).json(payrollResult);
//         return;
//       }

//       const pdfData = PdfGeneratorUtil.formatPayrollData(payrollResult.data);

//       // ✅ Pass locale to PDF generator
//       const pdfBuffer = await PdfGeneratorUtil.generatePayrollPdf(pdfData, locale);

//       const filename = `payroll-${pdfData.payPeriod.startDate}-${pdfData.payPeriod.endDate}.pdf`;

//       // Set response headers for PDF download
//       res.set({
//         'Content-Type': 'application/pdf',
//         'Content-Disposition': `attachment; filename="${filename}"`,
//         'Content-Length': pdfBuffer.length,
//       });

//       // Send the PDF
//       res.send(pdfBuffer);
//     } catch (error) {
//       console.error('[PdfController] Error generating PDF:', error);
//       res.status(500).json({
//         success: false,
//         error: 'Failed to generate PDF',
//         details: error instanceof Error ? error.message : 'Unknown error',
//       });
//     }
//   }
// }
