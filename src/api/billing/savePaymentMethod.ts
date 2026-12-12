// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import Stripe from 'stripe';
// import { getBranchNameByBranchId } from '../private/utils/getBusinessId';

// interface SavePaymentMethodRequest {
//   paymentMethodId: string;

//   branchId: string;
//   isDefault: boolean;
//   billingAddress?: {
//     line1: string;
//     line2?: string;
//     city: string;
//     state: string;
//     postal_code: string;
//     country: string;
//   };
//   cardholderName: string;
// }

// export const savePaymentMethod: RequestHandler = async (
//   req: Request,
//   res: Response,
// ): Promise<void> => {
//   try {
//     const prisma = await getPrisma();
//     const userId = req.userId;
//     const {
//       paymentMethodId,
//       isDefault,
//       billingAddress,
//       cardholderName,
//       branchId,
//     }: SavePaymentMethodRequest = req.body;

//     if (!userId) {
//       res.status(401).json({
//         success: false,
//         message: 'Authentication required',
//       });
//       return;
//     }

//     if (!paymentMethodId || !branchId) {
//       res.status(400).json({
//         success: false,
//         message: 'Payment method ID and business ID are required',
//       });
//       return;
//     }

//     // Verify business exists and user has access
//     const branch = await prisma.branch.findUnique({
//       where: {
//         id: branchId,
//       },
//       include: {
//         business: {
//           include: { user: { include: { profile: true, UserEmail: true } } },
//         },
//       },
//     });

//     if (!branch) {
//       res.status(403).json({
//         success: false,
//         message: 'Business not found or access denied',
//       });
//       return;
//     }

//     const branchName = await getBranchNameByBranchId(branchId);

//     const secretKey = process.env['STRIPE_SECRET_KEY'];
//     if (!secretKey) {
//       throw new Error('Missing STRIPE_SECRET_KEY environment variable');
//     }

//     const stripe = new Stripe(secretKey, {
//       apiVersion: '2026-05-27.dahlia',
//     });

//     // Get or create Stripe customer
//     let stripeCustomer = await prisma.stripeCustomer.findFirst({
//       where: {
//         branchId,
//       },
//     });

//     if (!stripeCustomer) {
//       // Create new Stripe customer
//       const customer = await stripe.customers.create({
//         email: branch.business.user.UserEmail[0]?.email,
//         name: branch.name && branchName ? `${branch.name} ` : cardholderName,
//         metadata: {
//           branchId: branch.id,
//           userId: userId,
//         },
//       });

//       // Save to our database
//       stripeCustomer = await prisma.stripeCustomer.create({
//         data: {
//           userId: userId,
//           branchId: branchId,
//           customerId: customer.id,
//         },
//       });
//     } else {
//       try {
//         await stripe.customers.retrieve(stripeCustomer.customerId);
//       } catch (error) {
//         // Create new Stripe customer since old one doesn't exist
//         const customer = await stripe.customers.create({
//           email: branch.business.user.UserEmail[0]?.email,
//           name: branch.name || cardholderName,
//           metadata: {
//             branchId: branch.id,
//             userId: userId,
//           },
//         });

//         // Update our database with the new customer ID
//         stripeCustomer = await prisma.stripeCustomer.update({
//           where: { id: stripeCustomer.id },
//           data: { customerId: customer.id },
//         });
//       }
//     }

//     const stripePaymentMethod = await stripe.paymentMethods.retrieve(paymentMethodId);

//     if (stripePaymentMethod.type !== 'card') {
//       res.status(400).json({
//         success: false,
//         message: 'Only card payment methods are currently supported',
//       });
//       return;
//     }

//     // Attach payment method to Stripe customer
//     await stripe.paymentMethods.attach(paymentMethodId, {
//       customer: stripeCustomer.customerId,
//     });

//     // Set as default in Stripe if requested
//     if (isDefault) {
//       await stripe.customers.update(stripeCustomer.customerId, {
//         invoice_settings: {
//           default_payment_method: paymentMethodId,
//         },
//       });
//     }

//     // If this is default, unset previous defaults in our database
//     if (isDefault) {
//       await prisma.paymentMethod.updateMany({
//         where: {
//           stripeCustomerId: stripeCustomer.id,
//           isDefault: true,
//           isActive: true,
//         },
//         data: {
//           isDefault: false,
//         },
//       });
//     }

//     // Check for duplicate cards
//     if (stripePaymentMethod.card?.fingerprint) {
//       const existingCard = await prisma.paymentMethod.findFirst({
//         where: {
//           stripeCustomerId: stripeCustomer.id,
//           fingerprint: stripePaymentMethod.card.fingerprint,
//           isActive: true,
//         },
//       });

//       if (existingCard) {
//         res.status(400).json({
//           success: false,
//           message: 'This card is already saved to your account',
//         });
//         return;
//       }
//     }

//     // Save to our database
//     const paymentMethod = await prisma.paymentMethod.create({
//       data: {
//         branchId: branchId,
//         stripeCustomerId: stripeCustomer.id,
//         type: 'CREDIT_CARD',
//         paymentMethodId: paymentMethodId,
//         fingerprint: stripePaymentMethod.card?.fingerprint,

//         // Card details
//         brand: stripePaymentMethod.card?.brand,
//         last4: stripePaymentMethod.card?.last4,
//         expMonth: stripePaymentMethod.card?.exp_month,
//         expYear: stripePaymentMethod.card?.exp_year,
//         country: stripePaymentMethod.card?.country,

//         // Billing address
//         billingAddressLine1: billingAddress?.line1,
//         billingAddressLine2: billingAddress?.line2,
//         billingAddressCity: billingAddress?.city,
//         billingAddressState: billingAddress?.state,
//         billingAddressPostalCode: billingAddress?.postal_code,
//         billingAddressCountry: billingAddress?.country,

//         isDefault: isDefault,
//       },
//     });
//     await syncPaymentMethods(stripeCustomer.id, branchId);
//     res.status(201).json({
//       success: true,
//       message: 'Payment method saved successfully',
//       data: {
//         id: paymentMethod.id,
//         brand: paymentMethod.brand,
//         last4: paymentMethod.last4,
//         expMonth: paymentMethod.expMonth,
//         expYear: paymentMethod.expYear,
//         isDefault: paymentMethod.isDefault,
//       },
//     });
//   } catch (error) {
//     console.error('❌ Error saving payment method:', error);

//     // Handle Stripe errors
//     if (error instanceof Stripe.errors.StripeError) {
//       switch (error.type) {
//         case 'StripeCardError':
//           res.status(400).json({
//             success: false,
//             message: 'Card declined. Please check your card details.',
//           });
//           return;
//         default:
//           res.status(400).json({
//             success: false,
//             message: 'Payment processing error. Please try again.',
//           });
//           return;
//       }
//     }

//     res.status(500).json({
//       success: false,
//       message: 'Failed to save payment method',
//     });
//   }
// };

// // Get payment methods from both sources and sync
// const syncPaymentMethods = async (stripeCustomerId: string, branchId: string) => {
//   const stripe = new Stripe(process.env['STRIPE_SECRET_KEY']!, {
//     apiVersion: '2026-05-27.dahlia',
//   });
//   const prisma = await getPrisma();
//   const stripeCustomerRecord = await prisma.stripeCustomer.findUnique({
//     where: { id: stripeCustomerId }, // This is your database ID
//   });

//   if (!stripeCustomerRecord) {
//     console.error('❌ Stripe customer not found in database:', stripeCustomerId);
//     return;
//   }

//   // Get from Stripe
//   const stripeMethods = await stripe.paymentMethods.list({
//     customer: stripeCustomerRecord.customerId, // Use the Stripe ID here!
//     type: 'card',
//   });

//   // Get from database
//   const dbMethods = await prisma.paymentMethod.findMany({
//     where: { stripeCustomerId: stripeCustomerId, isActive: true },
//   });

//   // Sync: Ensure all Stripe payment methods are in database
//   for (const stripeMethod of stripeMethods.data) {
//     const existsInDb = dbMethods.find((db) => db.paymentMethodId === stripeMethod.id);
//     if (!existsInDb && stripeMethod.card?.fingerprint) {
//       // Add missing payment method to database
//       await prisma.paymentMethod.create({
//         data: {
//           branchId,
//           stripeCustomerId: stripeCustomerId,
//           paymentMethodId: stripeMethod.id,
//           type: 'CREDIT_CARD',
//           brand: stripeMethod.card?.brand,
//           last4: stripeMethod.card?.last4,
//           expMonth: stripeMethod.card?.exp_month,
//           expYear: stripeMethod.card?.exp_year,
//           fingerprint: stripeMethod.card?.fingerprint,
//           isDefault: false,
//           isActive: true,
//         },
//       });
//     }
//   }
// };
