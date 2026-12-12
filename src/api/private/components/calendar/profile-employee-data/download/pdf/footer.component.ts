// // footer.component.ts
// import { rgb } from 'pdf-lib';
// import { PdfLayoutHelpers, PdfPageContext, PdfTextContent } from './pdf.types';

// export function drawFooter(
//   context: PdfPageContext,
//   helpers: PdfLayoutHelpers,
//   messages: PdfTextContent,
//   isRTL = false
// ): void {
//   const { width, margin } = context;
//   const { addText, addLine } = helpers;

//   const RIGHT = width - margin;
//   const footerY = 40;

//   addLine(footerY, 1, rgb(0.6, 0.6, 0.6));

//   const footerText = `${
//     messages.reportGeneratedBy
//   } ${new Date().toLocaleDateString()} ${messages.companyName}`;
//   const footerX = isRTL ? RIGHT : margin;

//   addText(
//     footerText,
//     footerX,
//     30,
//     8,
//     false,
//     rgb(0, 0, 0),
//     isRTL ? 'right' : 'left'
//   );

//   const disclaimer1X = isRTL ? RIGHT : margin;
//   const disclaimer2X = isRTL ? RIGHT : margin;

//   addText(
//     messages.disclaimer1,
//     disclaimer1X,
//     20,
//     7,
//     false,
//     rgb(0.8, 0, 0),
//     isRTL ? 'right' : 'left'
//   );

//   addText(
//     messages.disclaimer2,
//     disclaimer2X,
//     13,
//     7,
//     false,
//     rgb(0.8, 0, 0),
//     isRTL ? 'right' : 'left'
//   );
// }
