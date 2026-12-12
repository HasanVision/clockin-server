// import { rgb } from 'pdf-lib';
// import {
//   PdfPageContext,
//   PdfLayoutHelpers,
//   PdfTextContent,
//   PayrollPdfData,
// } from './pdf.types';
// import { formatDateForTimezone } from './text.utils';

// export function drawHeader(
//   context: PdfPageContext,
//   helpers: PdfLayoutHelpers,
//   messages: PdfTextContent,
//   data: PayrollPdfData,
//   isRTL = false
// ): number {
//   const { width, margin } = context;
//   let { y } = context;

//   const { addText, addRect } = helpers;

//   // Company header
//   addRect(y + 10, 30, rgb(0.1, 0.3, 0.6));

//   // Company name - centered for both
//   const companyNameX = width / 2;
//   addText(
//     messages.companyName,
//     companyNameX,
//     y - 10,
//     18,
//     true,
//     rgb(1, 1, 1),
//     'center'
//   );
//   y -= 70;

//   // Employee Information
//   const employeeInfoX = isRTL ? width - margin : margin;
//   addText(
//     messages.employeeInformation,
//     employeeInfoX,
//     y,
//     12,
//     true,
//     rgb(0, 0, 0),
//     isRTL ? 'right' : 'left'
//   );
//   y -= 25;

//   if (isRTL) {
//     // RTL Layout - Render labels and values SEPARATELY
//     const rightColX = width - margin;

//     // Employee - Render label and value separately
//     addText(messages.employee, rightColX, y, 11, true, rgb(0, 0, 0), 'right');
//     addText(
//       data.employee.name,
//       rightColX - 80,
//       y,
//       11,
//       false,
//       rgb(0, 0, 0),
//       'right'
//     );
//     y -= 18;

//     // Pay period - Render separately
//     addText(messages.payPeriod, rightColX, y, 11, true, rgb(0, 0, 0), 'right');
//     const payPeriodText = `${formatDateForTimezone(
//       data.payPeriod.startDate,
//       data.currency
//     )} - ${formatDateForTimezone(data.payPeriod.endDate, data.currency)}`;
//     addText(payPeriodText, rightColX - 80, y, 11, false, rgb(0, 0, 0), 'right');
//     y -= 18;

//     // Report generated - Render separately
//     addText(
//       messages.reportGenerated,
//       rightColX,
//       y,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     const reportDate = formatDateForTimezone(
//       new Date().toISOString(),
//       data.currency
//     );
//     addText(reportDate, rightColX - 80, y, 11, false, rgb(0, 0, 0), 'right');

//     // Left column
//     const leftColX = width / 2 - 20;

//     // Pay date - Render separately
//     addText(messages.payDate, leftColX, y, 11, true, rgb(0, 0, 0), 'right');
//     const payDateText = formatDateForTimezone(
//       data.payPeriod.endDate,
//       data.currency
//     );
//     addText(payDateText, leftColX - 80, y, 11, false, rgb(0, 0, 0), 'right');
//     y -= 18;

//     // Currency - Render separately
//     addText(messages.currency, leftColX, y, 11, true, rgb(0, 0, 0), 'right');
//     addText(data.currency, leftColX - 80, y, 11, false, rgb(0, 0, 0), 'right');
//   } else {
//     // LTR Layout (original)
//     const left = margin;
//     const right = width / 2 + 20;

//     // Employee name
//     addText(messages.employee, left, y, 11, true);
//     addText(data.employee.name, left + 70, y, 11);
//     y -= 18;

//     // Pay period
//     addText(messages.payPeriod, left, y, 11, true);
//     const payPeriodText = `${formatDateForTimezone(
//       data.payPeriod.startDate,
//       data.currency
//     )} - ${formatDateForTimezone(data.payPeriod.endDate, data.currency)}`;
//     addText(payPeriodText, left + 70, y, 11);

//     // Pay date
//     addText(messages.payDate, right, y, 11, true);
//     const payDateText = formatDateForTimezone(
//       data.payPeriod.endDate,
//       data.currency
//     );
//     addText(payDateText, right + 75, y, 11);
//     y -= 18;

//     // Report generated and currency
//     addText(messages.reportGenerated, left, y, 11, true);
//     const reportDate = formatDateForTimezone(
//       new Date().toISOString(),
//       data.currency
//     );
//     addText(reportDate, left + 100, y, 11);

//     addText(messages.currency, right, y, 11, true);
//     addText(data.currency, right + 75, y, 11);
//   }

//   return y - 30;
// }
