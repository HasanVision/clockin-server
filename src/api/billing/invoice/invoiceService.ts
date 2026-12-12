// import { getPrisma } from 'src/db/prisma.service';
// import Stripe from 'stripe';
// import { RequestHandler, Request, Response } from 'express';
// import { checkBranchBillingEligibility } from '../utils/generalUtils';

// import { Decimal } from '@prisma/client/runtime/client';
// import { CountryCode } from '@prisma/client';
// import { safeParam } from '../../express-helpers';

// export const setupBranchBillingHandler: RequestHandler = async (req: Request, res: Response) => {
//   try {
//     const branchId = safeParam(req.params['branchId']);
//     const prisma = await getPrisma();
//     if (!branchId) {
//       res.status(400).json({
//         message: 'Branch ID is required',
//       });
//       return;
//     }

//     const countryCode = req.country;
//     const result = await setupBranchBilling(branchId, countryCode);

//     if (result.success) {
//       res.json({
//         success: true,
//         data: result,
//         message: result.message,
//       });
//     } else {
//       res.status(400).json({
//         success: false,
//         error: result.error,
//         message: result.message,
//       });
//     }
//   } catch (error) {
//     console.error('❌ [setupBranchBillingHandler] Error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to setup billing',
//     });
//   }
// };

// export async function setupBranchBilling(branchId: string, countryCode: CountryCode) {
//   try {
//     const eligibility = await checkBranchBillingEligibility(branchId, countryCode);

//     if (
//       !eligibility.isEligibleForBilling ||
//       eligibility.extraEmployees === 0 ||
//       !eligibility.pricing
//     ) {
//       throw new Error('Branch is not eligible for billing or has no extra employees');
//     }

//     const ourInvoice = await createOurDatabaseInvoice(branchId, eligibility);

//     const stripeInvoice = await createAndPayStripeInvoice(branchId, ourInvoice, eligibility);

//     const updatedSubscription = await updateSubscriptionWithBilling(branchId, eligibility);

//     const paymentRecord = await createPaymentRecord(
//       updatedSubscription.id,
//       stripeInvoice,
//       eligibility,
//     );

//     return {
//       success: true,
//       invoice: ourInvoice,
//       stripeInvoice,
//       payment: paymentRecord,
//       subscription: updatedSubscription,
//       // amount: eligibility.pricing.formattedTotal,
//       extraEmployees: eligibility.extraEmployees,
//       message: `Billing setup complete! You'll be charged ${eligibility.pricing}/month for ${eligibility.extraEmployees} extra employee(s).`,
//     };
//   } catch (error: any) {
//     console.error('❌ [setupBranchBilling] Failed:', error);

//     return {
//       success: false,
//       error: error.message,
//       message: 'Failed to setup billing. Please try again.',
//     };
//   }
// }

// async function createOurDatabaseInvoice(branchId: string, eligibility: any) {
//   const prisma = await getPrisma();
//   const subscription = await prisma.businessSubscription.findUnique({
//     where: { branchId },
//     include: { branch: true },
//   });

//   if (!subscription) {
//     throw new Error('Subscription not found');
//   }

//   const invoice = await prisma.invoice.create({
//     data: {
//       subscriptionId: subscription.id,
//       invoiceNumber: `EMP-${Date.now()}`,
//       issueDate: new Date(),
//       dueDate: new Date(),
//       totalAmount: eligibility.pricing.totalMonthlyCost,
//       subtotalAmount: eligibility.pricing.totalMonthlyCost,
//       taxAmount: new Decimal(0),
//       discountAmount: new Decimal(0),
//       status: 'PENDING',
//       lineItems: {
//         period: 'Monthly Subscription',
//         branch: subscription.branch.name,
//         breakdown: [
//           {
//             description: 'Free Tier Employees',
//             quantity: eligibility.freeTierLimit,
//             unitPrice: 0,
//             total: 0,
//           },
//           {
//             description: 'Extra Billable Employees',
//             quantity: eligibility.extraEmployees,
//             unitPrice: eligibility.pricing.extraEmployeeFee,
//             total: eligibility.pricing.totalMonthlyCost,
//           },
//           {
//             description: 'Employees in Grace Period',
//             quantity: eligibility.gracePeriodEmployees,
//             unitPrice: 0,
//             total: 0,
//             note: 'Free for first 30 days',
//           },
//         ],
//         currency: eligibility.pricing.currency.code,
//         country: eligibility.pricing.country.code,
//       },
//     },
//   });

//   return invoice;
// }

// async function createAndPayStripeInvoice(branchId: string, ourInvoice: any, eligibility: any) {
//   const prisma = await getPrisma();
//   const branch = await prisma.branch.findUnique({
//     where: { id: branchId },
//     include: {
//       StripeCustomer: true,
//     },
//   });

//   if (!branch?.StripeCustomer || branch.StripeCustomer.length === 0) {
//     throw new Error('Stripe customer not found for branch');
//   }
//   const secretKey = process.env['STRIPE_SECRET_KEY'];
//   if (!secretKey) {
//     throw new Error('Missing STRIPE_SECRET_KEY environment variable');
//   }

//   const stripe = new Stripe(secretKey, {
//     apiVersion: '2026-05-27.dahlia',
//   });

//   const stripeCustomer = branch.StripeCustomer[0];

//   // Create Stripe invoice
//   const stripeInvoice = await stripe.invoices.create({
//     customer: stripeCustomer.customerId,
//     description: `Extra employee fee - ${branch.name}`,
//     metadata: {
//       ourInvoiceId: ourInvoice.id,
//       branchId: branchId,
//       extraEmployees: eligibility.extraEmployees.toString(),
//       billableEmployees: eligibility.billableEmployees.toString(),
//     },
//     auto_advance: true,
//   });

//   // Add invoice item
//   await stripe.invoiceItems.create({
//     customer: stripeCustomer.customerId,
//     invoice: stripeInvoice.id,
//     amount: Math.round(eligibility.pricing.totalMonthlyCost.toNumber() * 100),
//     currency: eligibility.pricing.currency.code.toLowerCase(),
//     description: `${eligibility.extraEmployees} extra employee(s) at ${eligibility.pricing.formattedTotal}/month`,
//   });

//   // Finalize and pay invoice
//   const finalizedInvoice = await stripe.invoices.finalizeInvoice(stripeInvoice.id);
//   const paidInvoice = await stripe.invoices.pay(finalizedInvoice.id);

//   // Update our invoice with Stripe reference
//   await prisma.invoice.update({
//     where: { id: ourInvoice.id },
//     data: {
//       stripeInvoiceId: paidInvoice.id,
//       status: 'PAID',
//       paidAt: new Date(),
//       pdfUrl: paidInvoice.invoice_pdf,
//     },
//   });

//   return paidInvoice;
// }

// async function updateSubscriptionWithBilling(branchId: string, eligibility: any) {
//   const prisma = await getPrisma();
//   const updatedSubscription = await prisma.businessSubscription.update({
//     where: { branchId },
//     data: {
//       extraEmployeesCount: eligibility.extraEmployees,
//       extraEmployeeTotalFee: eligibility.pricing.totalMonthlyCost,
//       totalAmount: eligibility.pricing.totalMonthlyCost,
//       lastPaymentStatus: 'SUCCESS',
//       lastPaymentDate: new Date(),
//     },
//   });

//   return updatedSubscription;
// }

// export async function createPaymentRecord(
//   subscriptionId: string,
//   stripeInvoice: any,
//   eligibility: any,
// ) {
//   try {
//     const prisma = await getPrisma();
//     const payment = await prisma.payment.create({
//       data: {
//         subscriptionId: subscriptionId,
//         amount: eligibility.pricing.totalMonthlyCost,
//         currencyCode: eligibility.pricing.currency.code,
//         status: 'SUCCESS',
//         referenceId: stripeInvoice.id,
//         paymentDate: new Date(),
//         paymentGateway: 'stripe',
//         gatewayResponse: stripeInvoice,
//       },
//     });

//     return payment;
//   } catch (error) {
//     console.error('❌ Failed to create payment record:', error);
//     throw error;
//   }
// }
