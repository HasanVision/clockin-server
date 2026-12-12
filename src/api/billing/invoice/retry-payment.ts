// import { getPrisma } from 'src/db/prisma.service';
// import { RequestHandler } from 'express';
// import Stripe from 'stripe';
// import { createPaymentRecord } from './invoiceService';
// import { getParam } from '../../express-helpers';

// export async function retryInvoicePaymentWithFix(invoiceId: string) {
//   try {
//     const prisma = await getPrisma();
//     const invoice = await prisma.invoice.findUnique({
//       where: { id: invoiceId },
//       select: {
//         id: true,
//         totalAmount: true,
//         lineItems: true,
//         subscriptionId: true,
//         subscription: {
//           select: {
//             id: true,
//             branchId: true,
//             branch: {
//               select: {
//                 StripeCustomer: {
//                   select: {
//                     customerId: true,
//                   },
//                 },
//               },
//             },
//           },
//         },
//       },
//     });

//     if (!invoice) {
//       throw new Error('Invoice not found');
//     }

//     const stripe = new Stripe(process.env['STRIPE_SECRET_KEY']!, {
//       apiVersion: '2026-05-27.dahlia',
//     });

//     // Safely access lineItems with type assertion
//     const lineItems = invoice.lineItems as any;
//     const currency = (lineItems?.currency as string)?.toLowerCase() || 'eur';
//     const branchName = (lineItems?.branch as string) || 'Unknown Branch';
//     const period = (lineItems?.period as string) || 'Unknown Period';
//     const extraEmployees = (lineItems?.breakdown?.[1]?.quantity as number) || 0;

//     const customerId = invoice.subscription.branch.StripeCustomer[0]?.customerId;
//     if (!customerId) {
//       throw new Error('Stripe customer not found');
//     }

//     const stripeInvoice = await stripe.invoices.create({
//       customer: customerId,
//       currency: currency,
//       description: `Retry - ${branchName} (${period})`,
//       metadata: {
//         originalInvoiceId: invoice.id,
//         branchId: invoice.subscription.branchId,
//         isRetry: 'true',
//       },
//       auto_advance: true,
//     });

//     await stripe.invoiceItems.create({
//       customer: customerId,
//       invoice: stripeInvoice.id,
//       amount: Math.round(Number(invoice.totalAmount) * 100),
//       currency: currency,
//       description: `${extraEmployees} extra employee(s)`,
//     });

//     // Finalize and pay
//     const finalizedInvoice = await stripe.invoices.finalizeInvoice(stripeInvoice.id);
//     const paidInvoice = await stripe.invoices.pay(finalizedInvoice.id);

//     await prisma.invoice.update({
//       where: { id: invoiceId },
//       data: {
//         stripeInvoiceId: paidInvoice.id,
//         status: 'PAID',
//         paidAt: new Date(),
//       },
//     });

//     const eligibilityData = {
//       pricing: {
//         totalMonthlyCost: invoice.totalAmount,
//         currency: {
//           code: currency.toUpperCase(),
//         },
//       },
//     };

//     await createPaymentRecord(invoice.subscription.id, paidInvoice, eligibilityData);

//     return { success: true, invoice: paidInvoice };
//   } catch (error) {
//     console.error('❌ Retry failed:', error);
//     return {
//       success: false,
//       error: error instanceof Error ? error.message : 'Unknown error',
//     };
//   }
// }

// export const retryInvoicePaymentHandler: RequestHandler = async (req, res) => {
//   try {
//     // const { branchId, invoiceId } = req.params;

//     const branchId = getParam(req, 'branchId');
//     const invoiceId = getParam(req, 'invoiceId');

//     const locale = req.locale;
//     if (!branchId) {
//       res.status(400).json({
//         message: 'Branch ID is required',
//       });
//       return;
//     }
//     if (!invoiceId) {
//       res.status(400).json({
//         message: 'invoiceId ID is required',
//       });
//       return;
//     }

//     const result = await retryInvoicePaymentWithFix(invoiceId);

//     if (result.success) {
//       res.json({
//         success: true,
//         message: 'Payment processed successfully',
//         invoiceId: result.invoice?.id,
//       });
//     } else {
//       res.status(400).json({
//         success: false,
//         message: result.error || 'Failed to process payment',
//       });
//     }
//   } catch (error) {
//     console.error('❌ [retryInvoicePaymentHandler] Failed:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to retry payment',
//     });
//   }
// };
