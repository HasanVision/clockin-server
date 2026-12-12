// import { PDFDocument } from 'pdf-lib';

// export interface PayrollPdfData {
//   employee: {
//     name: string;
//     id: string;
//   };
//   payPeriod: {
//     startDate: string;
//     endDate: string;
  
//   };
//   shifts: Array<{
//     startTime: string;
//     endTime: string | null;
//     shiftType: string;
//     grossShiftDurationMinutes: number;
//     netShiftDurationHours: number;
//     regularHours: number;
//     overtimeHours: number;
//     doubleTimeHours: number;
//     earnings: number;
//     overtimeEarnings: number;
//     totalEarnings: number;
//     timelinessScore: number;
//     ISOWeekNumber: number;
//     isHoliday: boolean;
//     timezone: string;
//   }>;
//   summary: {
//     totalShifts: number;
//     totalNetDurationHours: number;
//     totalRegularHours: number;
//     totalOvertimeHours: number;
//     totalDoubleTimeHours: number;
//     totalEarnings: number;
//     averageTimelinessScore: number;
//     weeklyBreakdown: Array<{
//       weekNumber: number;
//       totalHours: number;
//       totalRegularHours: number;
//       totalOvertimeHours: number;
//       shiftCount: number;
//     }>;
//   };
//   currency: string;
// }

// export interface PdfTextContent {
//   companyName: string;
//   employeeInformation: string;
//   employee: string;

//   employeeId: string;
//   payPeriod: string;
//   payDate: string;
//   reportGenerated: string;
//   currency: string;
//   payPeriodSummary: string;
//   totalShifts: string;
//   totalHours: string;
//   regularHours: string;
//   overtimeHours: string;
//   doubleTimeHours: string;
//   timelinessScore: string;
//   totalEarnings: string;
//   shiftDetails: string;
//   date: string;
//   duration: string;
//   regular: string;
//   ot: string;
//   dt: string;
//   earnings: string;
//   totals: string;
//   holiday: string;
//   noShiftsFound: string;
//   reportGeneratedBy: string;
//   disclaimer1: string;
//   disclaimer2: string;
//   week: string;
//   shifts: string;
// }

// export interface PdfLayoutHelpers {
//   addText: (
//     text: string,
//     x: number,
//     y: number,
//     size?: number,
//     boldText?: boolean,
//     color?: any,
//     align?: 'left' | 'right' | 'center'
//   ) => void;
//   addLine: (y: number, thickness?: number, color?: any) => void;
//   addRect: (y: number, h: number, color?: any) => void;
// }

// export interface PdfPageContext {
//   page: any;
//   pdfDoc: PDFDocument;
//   width: number;
//   height: number;
//   margin: number;
//   contentWidth: number;
//   y: number;
//   font: any;
//   bold: any;
// }
