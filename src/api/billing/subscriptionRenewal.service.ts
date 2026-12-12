// // subscriptionRenewal.service.ts
// import { getPrisma } from 'src/db/prisma.service';
// import Stripe from 'stripe';
// import { generateInvoicePDF } from './invoice/pdfGeneration.service';
// import { uploadPDFToS3 } from './invoice/s3Storage.service';
// import { checkBranchBillingEligibility } from './utils/generalUtils';

// // This would be set by middleware for API requests
// // You can use AsyncLocalStorage or a global context
// import { AsyncLocalStorage } from 'async_hooks';
// import { Decimal } from '@prisma/client/runtime/client';
// import { BillingCycle, CountryCode } from '@prisma/client';
// export const countryCodeContext = new AsyncLocalStorage<CountryCode>();

// export async function processSubscriptionRenewals(reqCountryCode?: CountryCode) {
//   const now = new Date();
//   const prisma = await getPrisma();
//   const expiredSubscriptions = await prisma.businessSubscription.findMany({
//     where: {
//       isActive: true,
//       currentPeriodEnd: {
//         lte: now,
//       },
//     },
//     include: {
//       branch: {
//         include: {
//           branchaddress: true,
//           StripeCustomer: true,
//         },
//       },
//       plan: true,
//     },
//   });

//   console.log(`📊 Found ${expiredSubscriptions.length} expired subscriptions to process`);

//   let successCount = 0;
//   let failureCount = 0;
//   let fallbackUsedCount = 0;

//   for (const subscription of expiredSubscriptions) {
//     try {
//       // Priority 1: Use branch's own countryCode
//       let countryCode = subscription.branch.countryCode;

//       // Priority 2: Fall back to request headers (passed as parameter)
//       if (!countryCode && reqCountryCode) {
//         countryCode = reqCountryCode;
//         fallbackUsedCount++;
//         console.log(
//           `⚠️ Using fallback country ${reqCountryCode} for branch ${subscription.branch.id} (no country code set)`,
//         );
//       }

//       // Priority 3: Fall back to context from AsyncLocalStorage
//       if (!countryCode) {
//         const contextCountry = countryCodeContext.getStore();
//         if (contextCountry) {
//           countryCode = contextCountry;
//           fallbackUsedCount++;
//           console.log(
//             `⚠️ Using context country ${contextCountry} for branch ${subscription.branch.id}`,
//           );
//         }
//       }

//       if (!countryCode) {
//         console.error(
//           `❌ No country code available for subscription ${subscription.id}, branch: ${subscription.branch.id}`,
//         );
//         failureCount++;
//         continue;
//       }

//       console.log(
//         `🔄 Renewing subscription ${subscription.id} for branch ${subscription.branch.name} (${countryCode})`,
//       );

//       await renewSubscriptionPeriod(subscription, countryCode);
//       successCount++;
//     } catch (error) {
//       console.error(`❌ Failed to renew subscription ${subscription.id}:`, error);
//       await handleRenewalFailure(subscription, error);
//       failureCount++;
//     }
//   }

//   console.log(
//     `✅ Renewal complete - Success: ${successCount}, Failed: ${failureCount}, Fallback used: ${fallbackUsedCount}`,
//   );

//   return {
//     total: expiredSubscriptions.length,
//     success: successCount,
//     failed: failureCount,
//     fallbackUsed: fallbackUsedCount,
//   };
// }

// async function renewSubscriptionPeriod(subscription: any, countryCode: CountryCode) {
//   const newPeriodStart = subscription.currentPeriodEnd;
//   const newPeriodEnd = calculateNextBillingDate(newPeriodStart, subscription.billingCycle);
//   const prisma = await getPrisma();
//   const eligibility = await checkBranchBillingEligibility(subscription.branchId, countryCode);

//   const renewedSubscription = await prisma.businessSubscription.update({
//     where: { id: subscription.id },
//     data: {
//       currentPeriodStart: newPeriodStart,
//       currentPeriodEnd: newPeriodEnd,
//       nextBillingDate: newPeriodEnd,
//       extraEmployeesCount: eligibility.extraEmployees,
//       extraEmployeeTotalFee: eligibility.pricing?.totalMonthlyCost || new Decimal(0),
//       totalAmount: eligibility.pricing?.totalMonthlyCost || new Decimal(0),
//       lastPaymentStatus: 'PENDING',
//     },
//   });

//   await createPeriodInvoice(subscription, eligibility, newPeriodStart, newPeriodEnd, countryCode);

//   return renewedSubscription;
// }

// async function createPeriodInvoice(
//   subscription: any,
//   eligibility: any,
//   periodStart: Date,
//   periodEnd: Date,
//   countryCode: CountryCode,
// ) {
//   const totalAmount = eligibility.pricing?.totalMonthlyCost || new Decimal(0);
//   const prisma = await getPrisma();
//   const invoice = await prisma.invoice.create({
//     data: {
//       subscriptionId: subscription.id,
//       invoiceNumber: `INV-${Date.now()}-${subscription.branchId.slice(-6)}`,
//       issueDate: new Date(),
//       dueDate: periodEnd,
//       totalAmount: totalAmount,
//       subtotalAmount: totalAmount,
//       taxAmount: new Decimal(0),
//       discountAmount: new Decimal(0),
//       status: 'PENDING',
//       lineItems: {
//         period: `${periodStart.toISOString().split('T')[0]} to ${
//           periodEnd.toISOString().split('T')[0]
//         }`,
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
//             unitPrice: eligibility.pricing?.extraEmployeeFee || 0,
//             total: eligibility.pricing?.totalMonthlyCost || 0,
//           },
//         ],
//         country: countryCode,
//         currency: eligibility.pricing?.currency?.code || 'USD',
//       },
//     },
//   });

//   try {
//     const pdfBuffer = await generateInvoicePDF(invoice, subscription, eligibility);

//     const fileName = `invoice-${invoice.invoiceNumber}-${Date.now()}.pdf`;
//     const pdfUrl = await uploadPDFToS3(pdfBuffer, fileName);

//     await prisma.invoice.update({
//       where: { id: invoice.id },
//       data: { pdfUrl },
//     });
//   } catch (error) {
//     console.error('❌ [createPeriodInvoice] PDF generation/upload failed:', error);
//   }

//   if (totalAmount.toNumber() > 0) {
//     await createStripeInvoiceForPeriod(subscription, invoice, eligibility, countryCode);
//   } else {
//     await prisma.invoice.update({
//       where: { id: invoice.id },
//       data: { status: 'PAID', paidAt: new Date() },
//     });
//   }

//   return invoice;
// }

// export async function getStripeCustomerForBranch(branchId: string) {
//   const prisma = await getPrisma();
//   const branch = await prisma.branch.findUnique({
//     where: { id: branchId },
//     include: { StripeCustomer: true },
//   });

//   if (!branch?.StripeCustomer || branch.StripeCustomer.length === 0) {
//     throw new Error(`No Stripe customer found for branch ${branchId}`);
//   }

//   return branch.StripeCustomer[0];
// }

// const secretKey = process.env['STRIPE_SECRET_KEY'];
// if (!secretKey) {
//   throw new Error('Missing STRIPE_SECRET_KEY environment variable');
// }

// const stripe = new Stripe(secretKey, {
//   apiVersion: '2026-05-27.dahlia',
// });

// export async function createStripeInvoiceForPeriod(
//   subscription: any,
//   ourInvoice: any,
//   eligibility: any,
//   countryCode: CountryCode,
// ) {
//   try {
//     const stripeCustomer = await getStripeCustomerForBranch(subscription.branchId);

//     const currency = eligibility.pricing.currency.code.toLowerCase();

//     const stripeInvoice = await stripe.invoices.create({
//       customer: stripeCustomer.customerId,
//       currency: currency,
//       description: `Employee subscription - ${subscription.branch.name} (${ourInvoice.lineItems.period})`,
//       metadata: {
//         ourInvoiceId: ourInvoice.id,
//         branchId: subscription.branchId,
//         period: ourInvoice.lineItems.period,
//         countryCode: countryCode,
//       },
//       auto_advance: true,
//     });

//     await stripe.invoiceItems.create({
//       customer: stripeCustomer.customerId,
//       invoice: stripeInvoice.id,
//       amount: Math.round(eligibility.pricing.totalMonthlyCost.toNumber() * 100),
//       currency: currency,
//       description: `${eligibility.extraEmployees} extra employee(s) at ${eligibility.pricing.extraEmployeeFee} each`,
//     });

//     const finalizedInvoice = await stripe.invoices.finalizeInvoice(stripeInvoice.id);
//     const prisma = await getPrisma();
//     await prisma.invoice.update({
//       where: { id: ourInvoice.id },
//       data: { stripeInvoiceId: finalizedInvoice.id },
//     });

//     console.log(
//       `✅ Stripe invoice created: ${finalizedInvoice.id} for branch ${subscription.branch.name}`,
//     );
//   } catch (error) {
//     console.error('❌ [createStripeInvoiceForPeriod] Failed:', error);
//   }
// }

// export function calculateNextBillingDate(startDate: Date, billingCycle: BillingCycle): Date {
//   const nextDate = new Date(startDate);

//   switch (billingCycle) {
//     case 'MONTHLY':
//       nextDate.setMonth(nextDate.getMonth() + 1);
//       break;
//     case 'QUARTERLY':
//       nextDate.setMonth(nextDate.getMonth() + 3);
//       break;
//     case 'YEARLY':
//       nextDate.setFullYear(nextDate.getFullYear() + 1);
//       break;
//     default:
//       nextDate.setMonth(nextDate.getMonth() + 1);
//   }

//   return nextDate;
// }

// async function handleRenewalFailure(subscription: any, error: any) {
//   const prisma = await getPrisma();
//   await prisma.businessSubscription.update({
//     where: { id: subscription.id },
//     data: {
//       lastPaymentStatus: 'FAILED',
//       subscriptionStatus: 'PAST_DUE',
//     },
//   });

//   console.error(`💥 Subscription ${subscription.id} marked as FAILED/PAST_DUE`);
// }
