// // layout-helpers.ts - Update to include text sanitization
// import { rgb } from 'pdf-lib';
// import { PdfLayoutHelpers, PdfPageContext } from './pdf.types';
// import { shapePureArabic } from './font.utils';

// export function createLayoutHelpers(
//   context: PdfPageContext,
//   isRTL = false
// ): PdfLayoutHelpers {
//   const addText: PdfLayoutHelpers['addText'] = (
//     text,
//     x,
//     y,
//     size = 10,
//     boldText = false,
//     color = rgb(0, 0, 0),
//     align: 'left' | 'right' | 'center' = isRTL ? 'right' : 'left'
//   ) => {
//     let processedText = text;

//     // Sanitize text for PDF compatibility (handles Turkish characters)
//     // processedText = sanitizeTextForPdf(processedText);

//     // Only shape pure Arabic strings
//     if (isRTL) {
//       processedText = shapePureArabic(processedText);
//     }

//     const page = context.page;
//     const font = boldText ? context.bold : context.font;

//     // Measure text width for correct alignment
//     const textWidth = font.widthOfTextAtSize(processedText, size);

//     let drawX = x;
//     if (align === 'center') {
//       drawX = x - textWidth / 2;
//     } else if (align === 'right') {
//       drawX = x - textWidth;
//     }

//     page.drawText(processedText, {
//       x: drawX,
//       y,
//       size,
//       font,
//       color,
//     });
//   };

//   const addLine: PdfLayoutHelpers['addLine'] = (
//     yPos,
//     thickness = 1,
//     color = rgb(0.8, 0.8, 0.8)
//   ) => {
//     const { margin, width } = context;
//     const page = context.page;
//     page.drawLine({
//       start: { x: margin, y: yPos },
//       end: { x: width - margin, y: yPos },
//       thickness,
//       color,
//     });
//   };

//   const addRect: PdfLayoutHelpers['addRect'] = (
//     yPos,
//     h,
//     color = rgb(0.9, 0.9, 0.9)
//   ) => {
//     const { margin, contentWidth } = context;
//     const page = context.page;
//     page.drawRectangle({
//       x: margin,
//       y: yPos - h,
//       width: contentWidth,
//       height: h,
//       color,
//     });
//   };

//   return { addText, addLine, addRect };
// }
