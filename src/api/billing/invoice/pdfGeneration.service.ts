// // services/pdfGeneration.service.ts
// import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

// export async function generateInvoicePDF(
//   invoice: any,
//   subscription: any,
//   eligibility: any
// ): Promise<Buffer> {
//   try {
//     // Create a new PDF document
//     const pdfDoc = await PDFDocument.create();
//     const page = pdfDoc.addPage([595.28, 841.89]); // A4 size

//     // Get fonts
//     const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
//     const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

//     const { width, height } = page.getSize();
//     let yPosition = height - 50;

//     // Header
//     page.drawText('INVOICE', {
//       x: 50,
//       y: yPosition,
//       size: 24,
//       font: fontBold,
//       color: rgb(0.173, 0.353, 0.627), // #2c5aa0
//     });
//     yPosition -= 40;

//     // Invoice details
//     page.drawText(`Invoice Number: ${invoice.invoiceNumber}`, {
//       x: 50,
//       y: yPosition,
//       size: 10,
//       font: font,
//     });
//     yPosition -= 15;

//     page.drawText(
//       `Issue Date: ${new Date(invoice.issueDate).toLocaleDateString()}`,
//       {
//         x: 50,
//         y: yPosition,
//         size: 10,
//         font: font,
//       }
//     );
//     yPosition -= 15;

//     page.drawText(
//       `Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`,
//       {
//         x: 50,
//         y: yPosition,
//         size: 10,
//         font: font,
//       }
//     );
//     yPosition -= 40;

//     // From/To sections
//     page.drawText('From:', {
//       x: 50,
//       y: yPosition,
//       size: 10,
//       font: fontBold,
//     });

//     page.drawText(
//       'Your Company Name\n123 Business Street\nToronto, ON M5V 2H1\nCanada\nbilling@youclockin.com',
//       {
//         x: 50,
//         y: yPosition - 20,
//         size: 10,
//         font: font,
//         lineHeight: 12,
//       }
//     );

//     page.drawText('To:', {
//       x: 300,
//       y: yPosition,
//       size: 10,
//       font: fontBold,
//     });

//     const toAddress = [
//       subscription.branch.name,
//       subscription.branch.address?.street || 'N/A',
//       `${subscription.branch.address?.city || 'N/A'}, ${
//         subscription.branch.address?.state || 'N/A'
//       }`,
//       `${subscription.branch.address?.postalCode || 'N/A'}, ${
//         subscription.branch.address?.country || 'N/A'
//       }`,
//     ].join('\n');

//     page.drawText(toAddress, {
//       x: 300,
//       y: yPosition - 20,
//       size: 10,
//       font: font,
//       lineHeight: 12,
//     });

//     yPosition -= 120;

//     // Table header
//     page.drawText('Description', {
//       x: 50,
//       y: yPosition,
//       size: 10,
//       font: fontBold,
//     });

//     page.drawText('Quantity', {
//       x: 400,
//       y: yPosition,
//       size: 10,
//       font: fontBold,
//     });

//     page.drawText('Unit Price', {
//       x: 450,
//       y: yPosition,
//       size: 10,
//       font: fontBold,
//     });

//     page.drawText('Amount', {
//       x: 520,
//       y: yPosition,
//       size: 10,
//       font: fontBold,
//     });

//     // Draw line under header
//     page.drawLine({
//       start: { x: 50, y: yPosition - 5 },
//       end: { x: 545, y: yPosition - 5 },
//       thickness: 1,
//       color: rgb(0, 0, 0),
//     });

//     yPosition -= 20;

//     // Free tier line
//     page.drawText('Free Tier Employees (included)', {
//       x: 50,
//       y: yPosition,
//       size: 10,
//       font: font,
//     });

//     page.drawText(eligibility.freeTierLimit.toString(), {
//       x: 400,
//       y: yPosition,
//       size: 10,
//       font: font,
//     });

//     page.drawText('$0.00', {
//       x: 450,
//       y: yPosition,
//       size: 10,
//       font: font,
//     });

//     page.drawText('$0.00', {
//       x: 520,
//       y: yPosition,
//       size: 10,
//       font: font,
//     });

//     yPosition -= 20;

//     // Extra employees line (if any)
//     if (eligibility.extraEmployees > 0) {
//       page.drawText('Extra Billable Employees', {
//         x: 50,
//         y: yPosition,
//         size: 10,
//         font: font,
//       });

//       page.drawText(eligibility.extraEmployees.toString(), {
//         x: 400,
//         y: yPosition,
//         size: 10,
//         font: font,
//       });

//       page.drawText(`$${eligibility.pricing.extraEmployeeFee}`, {
//         x: 450,
//         y: yPosition,
//         size: 10,
//         font: font,
//       });

//       page.drawText(eligibility.pricing.formattedTotal, {
//         x: 520,
//         y: yPosition,
//         size: 10,
//         font: font,
//       });

//       yPosition -= 20;
//     } else {
//       page.drawText('No additional charges - within free tier limits', {
//         x: 50,
//         y: yPosition,
//         size: 10,
//         font: font,
//         color: rgb(0.4, 0.4, 0.4),
//       });

//       yPosition -= 20;
//     }

//     // Draw line above total
//     page.drawLine({
//       start: { x: 50, y: yPosition - 5 },
//       end: { x: 545, y: yPosition - 5 },
//       thickness: 1,
//       color: rgb(0, 0, 0),
//     });

//     yPosition -= 20;

//     // Total
//     page.drawText('TOTAL:', {
//       x: 450,
//       y: yPosition,
//       size: 12,
//       font: fontBold,
//     });

//     page.drawText(eligibility.pricing.formattedTotal, {
//       x: 520,
//       y: yPosition,
//       size: 12,
//       font: fontBold,
//       color: rgb(0.173, 0.353, 0.627), // #2c5aa0
//     });

//     yPosition -= 60;

//     // Footer
//     page.drawText('Thank you for choosing our service!', {
//       x: 50,
//       y: yPosition,
//       size: 10,
//       font: font,
//       color: rgb(0.4, 0.4, 0.4),
//     });

//     page.drawText('Questions? Contact us at support@yourcompany.com', {
//       x: 50,
//       y: yPosition - 15,
//       size: 8,
//       font: font,
//       color: rgb(0.4, 0.4, 0.4),
//     });

//     // Serialize the PDF to bytes
//     const pdfBytes = await pdfDoc.save();

//     return Buffer.from(pdfBytes);
//   } catch (error) {
//     console.error('❌ PDF-LIB generation failed:', error);
//     throw error;
//   }
// }
