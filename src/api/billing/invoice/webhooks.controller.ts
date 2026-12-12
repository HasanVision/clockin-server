// import { RequestHandler } from 'express';
// import Stripe from 'stripe';
// import { getPrisma } from 'src/db/prisma.service';
// import { createPaymentRecord } from './invoiceService';

// const stripe = new Stripe(process.env['STRIPE_SECRET_KEY']!, {
//   apiVersion: '2026-05-27.dahlia',
// });

// export const handleStripeWebhook: RequestHandler = async (req, res) => {
//   const prisma = await getPrisma();
//   const sig = req.headers['stripe-signature'];
//   const endpointSecret = process.env['STRIPE_WEBHOOK_SECRET'];

//   // Validate webhook signature
//   if (!sig) {
//     console.error('❌ Missing Stripe signature');
//     res.status(400).send('Missing Stripe signature');
//     return;
//   }

//   if (!endpointSecret) {
//     console.error('❌ Webhook secret not configured');
//     res.status(500).send('Webhook configuration error');
//     return;
//   }

//   let event;

//   try {
//     event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
//   } catch (err: any) {
//     console.error('❌ Webhook signature verification failed:', err.message);
//     res.status(400).send(`Webhook Error: ${err.message}`);
//     return;
//   }

//   // Handle the event
//   try {
//     switch (event.type) {
//       case 'invoice.payment_succeeded':
//         await handleInvoicePaymentSucceeded(event.data.object);
//         break;

//       case 'invoice.payment_failed':
//         await handleInvoicePaymentFailed(event.data.object);
//         break;

//       case 'customer.subscription.created':
//         await handleSubscriptionCreated(event.data.object);
//         break;

//       case 'customer.subscription.updated':
//         await handleSubscriptionUpdated(event.data.object);
//         break;

//       case 'customer.subscription.deleted':
//         await handleSubscriptionDeleted(event.data.object);
//         break;

//       default:
//         console.log(`🤷 Unhandled event type: ${event.type}`);
//     }

//     res.json({ received: true });
//   } catch (error) {
//     console.error('❌ Error processing webhook:', error);
//     res.status(500).json({ error: 'Webhook processing failed' });
//   }
// };

// async function handleInvoicePaymentSucceeded(invoice: any) {
//   console.log('💰 Invoice payment succeeded:', invoice.id);

//   try {
//     const prisma = await getPrisma();
//     const subscription = await prisma.businessSubscription.findFirst({
//       where: {
//         stripeSubscriptionId: invoice.subscription,
//       },
//       include: {
//         invoices: {
//           where: { stripeInvoiceId: invoice.id },
//           take: 1,
//         },
//       },
//     });

//     if (!subscription) {
//       console.error('❌ Subscription not found for invoice:', invoice.subscription);
//       return;
//     }

//     let dbInvoice = subscription.invoices[0];

//     if (dbInvoice) {
//       dbInvoice = await prisma.invoice.update({
//         where: { id: dbInvoice.id },
//         data: {
//           status: 'PAID',
//           paidAt: new Date(),
//           stripeInvoiceId: invoice.id,
//           pdfUrl: invoice.invoice_pdf,
//         },
//       });
//       console.log('✅ Updated existing invoice:', dbInvoice.invoiceNumber);
//     } else {
//       // Create new invoice record
//       dbInvoice = await prisma.invoice.create({
//         data: {
//           subscriptionId: subscription.id,
//           invoiceNumber: invoice.number || `INV-${Date.now()}`,
//           issueDate: new Date(invoice.created * 1000),
//           dueDate: new Date(invoice.due_date * 1000),
//           totalAmount: invoice.amount_paid / 100,
//           subtotalAmount: invoice.subtotal / 100,
//           taxAmount: invoice.tax || 0,
//           status: 'PAID',
//           stripeInvoiceId: invoice.id,
//           pdfUrl: invoice.invoice_pdf,
//           paidAt: new Date(),
//           lineItems: {
//             period: `Auto-generated from Stripe`,
//             branch: subscription.branchId,
//             currency: invoice.currency.toUpperCase(),
//             breakdown: [
//               {
//                 description: 'Subscription Payment',
//                 quantity: 1,
//                 unitPrice: invoice.amount_paid / 100,
//                 total: invoice.amount_paid / 100,
//               },
//             ],
//           },
//         },
//       });
//       console.log('✅ Created new invoice from webhook:', dbInvoice.invoiceNumber);
//     }

//     // Create payment record
//     const paymentRecord = await createPaymentRecord(subscription.id, invoice, {
//       pricing: {
//         totalMonthlyCost: invoice.amount_paid / 100,
//         currency: { code: invoice.currency.toUpperCase() },
//       },
//     });

//     console.log('✅ Payment record created:', paymentRecord.id);

//     // Update subscription with latest payment info
//     await prisma.businessSubscription.update({
//       where: { id: subscription.id },
//       data: {
//         lastPaymentStatus: 'SUCCESS',
//         lastPaymentDate: new Date(),
//         currentPeriodEnd: new Date(invoice.period_end * 1000),
//         nextBillingDate: new Date(invoice.period_end * 1000),
//       },
//     });

//     console.log('✅ Subscription updated with payment info');
//   } catch (error) {
//     console.error('❌ Error handling payment success:', error);
//     throw error;
//   }
// }

// async function handleInvoicePaymentFailed(invoice: any) {
//   console.log('❌ Invoice payment failed:', invoice.id);

//   try {
//     const prisma = await getPrisma();
//     const subscription = await prisma.businessSubscription.findFirst({
//       where: { stripeSubscriptionId: invoice.subscription },
//     });

//     if (subscription) {
//       await prisma.businessSubscription.update({
//         where: { id: subscription.id },
//         data: {
//           lastPaymentStatus: 'FAILED',
//           subscriptionStatus: 'PAST_DUE',
//         },
//       });
//       console.log('✅ Updated subscription to PAST_DUE');
//     }

//     // Update invoice if it exists
//     await prisma.invoice.updateMany({
//       where: { stripeInvoiceId: invoice.id },
//       data: {
//         status: 'FAILED',
//         paidAt: null,
//       },
//     });
//   } catch (error) {
//     console.error('❌ Error handling payment failure:', error);
//   }
// }

// async function handleSubscriptionCreated(subscription: any) {
//   console.log('🎯 Subscription created:', subscription.id);

//   try {
//     const prisma = await getPrisma();
//     // Find branch by customer ID
//     const stripeCustomer = await prisma.stripeCustomer.findFirst({
//       where: { customerId: subscription.customer },
//       include: { branch: true },
//     });

//     if (stripeCustomer) {
//       await prisma.businessSubscription.update({
//         where: { branchId: stripeCustomer.branchId },
//         data: {
//           stripeSubscriptionId: subscription.id,
//           subscriptionStatus: subscription.status.toUpperCase(),
//           currentPeriodEnd: new Date(subscription.current_period_end * 1000),
//           nextBillingDate: new Date(subscription.current_period_end * 1000),
//         },
//       });
//       console.log('✅ Linked Stripe subscription to branch:', stripeCustomer.branchId);
//     }
//   } catch (error) {
//     console.error('❌ Error handling subscription creation:', error);
//   }
// }

// async function handleSubscriptionUpdated(subscription: any) {
//   console.log('📝 Subscription updated:', subscription.id);

//   try {
//     const prisma = await getPrisma();
//     await prisma.businessSubscription.updateMany({
//       where: { stripeSubscriptionId: subscription.id },
//       data: {
//         subscriptionStatus: subscription.status.toUpperCase(),
//         currentPeriodEnd: new Date(subscription.current_period_end * 1000),
//         nextBillingDate: new Date(subscription.current_period_end * 1000),
//         autoRenew: subscription.cancel_at_period_end ? false : true,
//       },
//     });
//   } catch (error) {
//     console.error('❌ Error handling subscription update:', error);
//   }
// }

// async function handleSubscriptionDeleted(subscription: any) {
//   console.log('🗑️ Subscription deleted:', subscription.id);

//   try {
//     const prisma = await getPrisma();
//     await prisma.businessSubscription.updateMany({
//       where: { stripeSubscriptionId: subscription.id },
//       data: {
//         subscriptionStatus: 'CANCELED',
//         autoRenew: false,
//         canceledAt: new Date(),
//       },
//     });
//   } catch (error) {
//     console.error('❌ Error handling subscription deletion:', error);
//   }
// }
