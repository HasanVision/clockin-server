// // shift-details.component.ts
// import { rgb } from 'pdf-lib';

// import {
//   PdfPageContext,
//   PdfLayoutHelpers,
//   PdfTextContent,
//   PayrollPdfData,
// } from './pdf.types';
// import { formatDateForTimezone } from './text.utils';

// export function drawShiftDetails(
//   context: PdfPageContext,
//   helpers: PdfLayoutHelpers,
//   messages: PdfTextContent,
//   data: PayrollPdfData,
//   isRTL = false
// ): number {
//   const { pdfDoc, width, height, margin, contentWidth } = context;
//   let { y } = context;

//   const { addText, addRect, addLine } = helpers;

//   const RIGHT = width - margin;

//   const ensurePageSpace = (needed: number) => {
//     if (y < needed) {
//       context.page = pdfDoc.addPage();
//       y = height - margin;
//       context.y = y;
//     }
//   };

//   // Ensure space for header
//   ensurePageSpace(200);

//   // Section title
//   addRect(y + 5, 25);
//   const titleX = isRTL ? RIGHT : margin;
//   addText(
//     messages.shiftDetails,
//     titleX,
//     y - 10,
//     14,
//     true,
//     rgb(0, 0, 0),
//     isRTL ? 'right' : 'left'
//   );
//   y -= 35;

//   const totalWidth = contentWidth;

//   if (isRTL) {
//     // RTL Table: Earnings | DT | OT | Regular | Duration | Date
//     const colWidths = [0.25, 0.1, 0.1, 0.15, 0.15, 0.25].map(
//       (w) => totalWidth * w
//     );

//     // Starting from RIGHT
//     const colPositions = colWidths.reduceRight<number[]>((acc, w) => {
//       const prevPos = acc.length > 0 ? acc[0] : RIGHT;
//       acc.unshift(prevPos - w);
//       return acc;
//     }, []);

//     const drawTableHeader = () => {
//       addRect(y + 5, 20, rgb(0.95, 0.95, 0.95));

//       const headers = [
//         messages.earnings,
//         messages.dt,
//         messages.ot,
//         messages.regular,
//         messages.duration,
//         messages.date,
//       ];

//       headers.forEach((h, i) => {
//         const headerRight = colPositions[i] + colWidths[i] - 5;
//         addText(h, headerRight, y, 10, true, rgb(0, 0, 0), 'right');
//       });

//       y -= 25;
//     };

//     drawTableHeader();

//     if (data.shifts?.length) {
//       data.shifts.forEach((shift, i) => {
//         ensurePageSpace(80);

//         if (i % 2 === 0) {
//           addRect(y + 2, 15, rgb(0.98, 0.98, 0.98));
//         }

//         const shiftDate = formatDateForTimezone(
//           shift.startTime,
//           shift.timezone
//         );

//         const row = [
//           `${data.currency} ${shift.totalEarnings.toFixed(2)}`,
//           shift.doubleTimeHours.toFixed(2),
//           shift.overtimeHours.toFixed(2),
//           shift.regularHours.toFixed(2),
//           `${shift.netShiftDurationHours.toFixed(2)}h`,
//           shiftDate,
//         ];

//         row.forEach((val, i) => {
//           const cellRight = colPositions[i] + colWidths[i] - 5;
//           addText(val, cellRight, y, 9, false, rgb(0, 0, 0), 'right');
//         });

//         if (shift.isHoliday) {
//           const holidayRight = colPositions[5] + colWidths[5] - 5;
//           addText(
//             messages.holiday,
//             holidayRight,
//             y - 12,
//             7,
//             false,
//             rgb(0.8, 0, 0),
//             'right'
//           );
//         }

//         y -= 18;
//       });

//       // Totals row
//       addLine(y + 5, 2, rgb(0, 0, 0));
//       y -= 10;

//       const totals = [
//         `${data.currency} ${data.summary.totalEarnings.toFixed(2)}`,
//         data.summary.totalDoubleTimeHours.toFixed(2),
//         data.summary.totalOvertimeHours.toFixed(2),
//         data.summary.totalRegularHours.toFixed(2),
//         `${data.summary.totalNetDurationHours.toFixed(2)}h`,
//         messages.totals,
//       ];

//       totals.forEach((val, i) => {
//         const totalRight = colPositions[i] + colWidths[i] - 5;
//         addText(
//           val,
//           totalRight,
//           y,
//           10,
//           true,
//           i === 0 ? rgb(0, 0.5, 0) : rgb(0, 0, 0),
//           'right'
//         );
//       });

//       y -= 20;
//     }
//   } else {
//     // LTR Table
//     const colWidths = [0.2, 0.15, 0.15, 0.1, 0.1, 0.3].map(
//       (w) => totalWidth * w
//     );
//     const colPositions = colWidths.reduce<number[]>((acc, w, i) => {
//       acc.push(i === 0 ? margin : acc[i - 1] + colWidths[i - 1]);
//       return acc;
//     }, []);

//     const drawTableHeader = () => {
//       addRect(y + 5, 20, rgb(0.95, 0.95, 0.95));
//       const headers = [
//         messages.date,
//         messages.duration,
//         messages.regular,
//         messages.ot,
//         messages.dt,
//         messages.earnings,
//       ];

//       headers.forEach((h, i) => {
//         addText(h, colPositions[i], y, 10, true);
//       });

//       y -= 25;
//     };

//     drawTableHeader();

//     if (data.shifts?.length) {
//       data.shifts.forEach((shift, i) => {
//         ensurePageSpace(80);

//         if (i % 2 === 0) {
//           addRect(y + 2, 15, rgb(0.98, 0.98, 0.98));
//         }

//         const shiftDate = formatDateForTimezone(
//           shift.startTime,
//           shift.timezone
//         );
//         const row = [
//           shiftDate,
//           `${shift.netShiftDurationHours.toFixed(2)}h`,
//           shift.regularHours.toFixed(2),
//           shift.overtimeHours.toFixed(2),
//           shift.doubleTimeHours.toFixed(2),
//           `${data.currency} ${shift.totalEarnings.toFixed(2)}`,
//         ];

//         row.forEach((val, i) => {
//           addText(val, colPositions[i], y, 9);
//         });

//         if (shift.isHoliday) {
//           addText(
//             messages.holiday,
//             colPositions[0],
//             y - 12,
//             7,
//             false,
//             rgb(0.8, 0, 0)
//           );
//         }

//         y -= 18;
//       });

//       // Totals row
//       addLine(y + 5, 2, rgb(0, 0, 0));
//       y -= 10;

//       const totals = [
//         messages.totals,
//         `${data.summary.totalNetDurationHours.toFixed(2)}h`,
//         data.summary.totalRegularHours.toFixed(2),
//         data.summary.totalOvertimeHours.toFixed(2),
//         data.summary.totalDoubleTimeHours.toFixed(2),
//         `${data.currency} ${data.summary.totalEarnings.toFixed(2)}`,
//       ];

//       totals.forEach((val, i) => {
//         addText(
//           val,
//           colPositions[i],
//           y,
//           10,
//           true,
//           i === 5 ? rgb(0, 0.5, 0) : rgb(0, 0, 0)
//         );
//       });

//       y -= 20;
//     }
//   }

//   if (!data.shifts?.length) {
//     const noShiftsX = isRTL ? RIGHT : margin;
//     addText(
//       messages.noShiftsFound,
//       noShiftsX,
//       y,
//       10,
//       false,
//       rgb(0, 0, 0),
//       isRTL ? 'right' : 'left'
//     );
//     y -= 20;
//   }

//   return y;
// }
