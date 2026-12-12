// import { rgb } from 'pdf-lib';
// import {
//   PdfPageContext,
//   PdfLayoutHelpers,
//   PdfTextContent,
//   PayrollPdfData,
// } from './pdf.types';

// export function drawSummarySection(
//   context: PdfPageContext,
//   helpers: PdfLayoutHelpers,
//   messages: PdfTextContent,
//   data: PayrollPdfData,
//   isRTL = false
// ): number {
//   const { width, margin } = context;
//   let { y } = context;

//   const { addText, addRect } = helpers;
//   const RIGHT = width - margin;

//   // Background bar for section title
//   addRect(y + 5, 25);

//   const titleX = isRTL ? RIGHT : margin;
//   addText(
//     messages.payPeriodSummary,
//     titleX,
//     y - 10,
//     12,
//     true,
//     rgb(0, 0, 0),
//     isRTL ? 'right' : 'left'
//   );
//   y -= 35;

//   if (isRTL) {
//     // RTL Layout - Render labels and values separately
//     const rightColX = RIGHT;
//     const leftColX = width / 2 + 40;
//     const valueOffset = 100; // Space between label and value

//     // Right Column (main stats)
//     addText(
//       messages.totalShifts,
//       rightColX,
//       y,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     addText(
//       String(data.summary.totalShifts),
//       rightColX - valueOffset,
//       y,
//       11,
//       false,
//       rgb(0, 0, 0),
//       'right'
//     );
//     y -= 16;

//     addText(messages.totalHours, rightColX, y, 11, true, rgb(0, 0, 0), 'right');
//     addText(
//       `${data.summary.totalNetDurationHours.toFixed(2)}h`,
//       rightColX - valueOffset,
//       y,
//       11,
//       false,
//       rgb(0, 0, 0),
//       'right'
//     );
//     y -= 16;

//     addText(
//       messages.regularHours,
//       rightColX,
//       y,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     addText(
//       `${data.summary.totalRegularHours.toFixed(2)}h`,
//       rightColX - valueOffset,
//       y,
//       11,
//       false,
//       rgb(0, 0, 0),
//       'right'
//     );
//     y -= 16;

//     addText(
//       messages.overtimeHours,
//       rightColX,
//       y,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     addText(
//       `${data.summary.totalOvertimeHours.toFixed(2)}h`,
//       rightColX - valueOffset,
//       y,
//       11,
//       false,
//       rgb(0, 0, 0),
//       'right'
//     );
//     y -= 16;

//     // Left Column (secondary stats)
//     let ry = y + 48;

//     addText(
//       messages.doubleTimeHours,
//       leftColX,
//       ry,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     addText(
//       `${data.summary.totalDoubleTimeHours.toFixed(2)}h`,
//       leftColX - valueOffset,
//       ry,
//       11,
//       false,
//       rgb(0, 0, 0),
//       'right'
//     );
//     ry -= 16;

//     const timelinessColor =
//       data.summary.averageTimelinessScore >= 90
//         ? rgb(0, 0.5, 0)
//         : data.summary.averageTimelinessScore >= 80
//         ? rgb(0.8, 0.6, 0)
//         : rgb(0.8, 0, 0);

//     addText(
//       messages.timelinessScore,
//       leftColX,
//       ry,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     addText(
//       `${data.summary.averageTimelinessScore}%`,
//       leftColX - valueOffset,
//       ry,
//       11,
//       false,
//       timelinessColor,
//       'right'
//     );
//     ry -= 16;

//     addText(
//       messages.totalEarnings,
//       leftColX,
//       ry,
//       11,
//       true,
//       rgb(0, 0, 0),
//       'right'
//     );
//     addText(
//       `${data.currency} ${data.summary.totalEarnings.toFixed(2)}`,
//       leftColX - valueOffset,
//       ry,
//       11,
//       true,
//       rgb(0, 0.5, 0),
//       'right'
//     );
//     ry -= 16;

//     y = Math.min(y, ry) - 20;
//   } else {
//     // LTR Layout (original)
//     const labelGap = 120;
//     const summaryLeft = margin;
//     const summaryRight = width / 2 + 20;

//     // Left Column
//     addText(messages.totalShifts, summaryLeft, y, 11, true);
//     addText(String(data.summary.totalShifts), summaryLeft + labelGap, y, 11);
//     y -= 16;

//     const totalHoursText = `${data.summary.totalNetDurationHours.toFixed(2)}h`;
//     addText(messages.totalHours, summaryLeft, y, 11, true);
//     addText(totalHoursText, summaryLeft + labelGap, y, 11);
//     y -= 16;

//     const regularHoursText = `${data.summary.totalRegularHours.toFixed(2)}h`;
//     addText(messages.regularHours, summaryLeft, y, 11, true);
//     addText(regularHoursText, summaryLeft + labelGap, y, 11);
//     y -= 16;

//     const overtimeHoursText = `${data.summary.totalOvertimeHours.toFixed(2)}h`;
//     addText(messages.overtimeHours, summaryLeft, y, 11, true);
//     addText(overtimeHoursText, summaryLeft + labelGap, y, 11);
//     y -= 16;

//     // Right Column
//     let ry = y + 48;

//     const doubleTimeText = `${data.summary.totalDoubleTimeHours.toFixed(2)}h`;
//     addText(messages.doubleTimeHours, summaryRight, ry, 11, true);
//     addText(doubleTimeText, summaryRight + labelGap, ry, 11);
//     ry -= 16;

//     const timelinessText = `${data.summary.averageTimelinessScore}%`;
//     const timelinessColor =
//       data.summary.averageTimelinessScore >= 90
//         ? rgb(0, 0.5, 0)
//         : data.summary.averageTimelinessScore >= 80
//         ? rgb(0.8, 0.6, 0)
//         : rgb(0.8, 0, 0);
//     addText(messages.timelinessScore, summaryRight, ry, 11, true);
//     addText(
//       timelinessText,
//       summaryRight + labelGap,
//       ry,
//       11,
//       false,
//       timelinessColor
//     );
//     ry -= 16;

//     const earningsText = `${data.currency} ${data.summary.totalEarnings.toFixed(
//       2
//     )}`;
//     addText(messages.totalEarnings, summaryRight, ry, 11, true);
//     addText(
//       earningsText,
//       summaryRight + labelGap,
//       ry,
//       11,
//       true,
//       rgb(0, 0.5, 0)
//     );
//     ry -= 16;

//     y = Math.min(y, ry) - 20;
//   }

//   return y;
// }
