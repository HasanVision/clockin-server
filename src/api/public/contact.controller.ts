// // contact.controller.ts
// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { sendPublicContactNotification } from '../mail/auth/contactUs/sendPublicContactNotification';

// export const submitPublicContact: RequestHandler = async (req, res) => {
//   try {
//     const {
//       firstName,
//       lastName,
//       email,
//       phone,
//       company,
//       inquiryType,
//       subject,
//       message,
//       newsletterSubscription,
//       ipAddress,
//       userAgent,
//       pageUrl,
//       locale,
//     } = req.body;
//     const prisma = await getPrisma();

//     // Validate required fields
//     if (!firstName || !lastName || !email || !subject || !message) {
//       return res.status(400).json({
//         success: false,
//         message:
//           'Missing required fields: firstName, lastName, email, subject, and message are required',
//       });
//     }

//     // Create the contact submission
//     // All fields with defaults in schema are automatically handled
//     const contact = await prisma.publicContact.create({
//       data: {
//         // Required fields
//         firstName,
//         lastName,
//         email,
//         subject,
//         message,

//         // Optional fields (use null if not provided)
//         phone: phone || null,
//         company: company || null,
//         inquiryType: inquiryType || 'GENERAL', // Default is GENERAL in schema
//         newsletterSubscription: newsletterSubscription ?? false, // Default is false in schema
//         ipAddress: ipAddress || null,
//         userAgent: userAgent || null,
//         pageUrl: pageUrl || null,

//         updatedAt: new Date(),
//         // Fields with defaults don't need to be specified:
//         // - id: auto-generated (you need to handle this)
//         // - createdAt: defaults to now()
//         // - updatedAt: auto-updated by Prisma
//         // - status: defaults to NEW
//         // - tags: defaults to empty array []
//         // - notes: defaults to null
//         // - assignedTo: defaults to null
//       },
//     });

//     // Send notification email (don't await - let it run in background)
//     sendPublicContactNotification(
//       {
//         id: contact.id,
//         firstName,
//         lastName,
//         email,
//         phone,
//         company,
//         inquiryType,
//         subject,
//         message,
//         newsletterSubscription: newsletterSubscription || false,
//         createdAt: contact.createdAt,
//       },
//       locale,
//     ).catch((error) => {
//       console.error('Failed to send public contact email:', error);
//       // Don't throw - email failure shouldn't break the form submission
//     });

//     return res.status(201).json({
//       success: true,
//       message: 'Contact form submitted successfully',
//       data: {
//         id: contact.id,
//         createdAt: contact.createdAt,
//         status: contact.status,
//       },
//     });
//   } catch (error: any) {
//     console.error('❌ Error submitting public contact form:', error);

//     return res.status(500).json({
//       success: false,
//       message: 'Failed to submit contact form',
//       error: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };
