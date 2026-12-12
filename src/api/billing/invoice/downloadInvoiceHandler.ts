// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { getParam } from '../../express-helpers';

// export const downloadInvoiceHandler: RequestHandler = async (req, res) => {
//   try {
//     const prisma = await getPrisma();

//     const invoiceId = getParam(req, 'invoiceId');

//     const locale = req.locale;
//     if (!invoiceId) {
//       res.status(400).json({
//         message: 'invoiceId ID is required',
//       });
//       return;
//     }

//     const invoice = await prisma.invoice.findUnique({
//       where: { id: invoiceId },
//       include: { subscription: { include: { branch: true } } },
//     });

//     if (!invoice?.pdfUrl) {
//       res.status(404).json({ error: 'Invoice PDF not found' });
//       return;
//     }

//     res.redirect(invoice.pdfUrl);
//   } catch (error) {
//     console.error('❌ Download invoice error:', error);
//     res.status(500).json({ error: 'Failed to download invoice' });
//   }
// };
