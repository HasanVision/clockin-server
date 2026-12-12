// // user-contact.controller.ts
// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { sendUserContactNotification } from '../../mail/auth/contactUs/sendUserContactNotification';
// import { Locale } from '../components/notifications/getProcessor/shift-attendance.generator';

// export const submitUserContact: RequestHandler = async (req, res) => {
//   try {
//     const profileId = req.profileId;
//     const { inquiryType, subject, message, contactPreference, urgency, pageUrl } = req.body;
//     const locale = req.locale as Locale;
//     const prisma = await getPrisma();
//     // Validate required fields
//     if (!inquiryType || !subject || !message) {
//       return res.status(400).json({
//         success: false,
//         message: 'Missing required fields',
//       });
//     }

//     // Verify profile exists and get user info
//     const profile = await prisma.profile.findUnique({
//       where: { id: profileId },
//       include: {
//         user: {
//           select: {
//             firstName: true,
//             lastName: true,
//             UserEmail: true,
//           },
//         },
//       },
//     });

//     if (!profile) {
//       return res.status(404).json({
//         success: false,
//         message: 'Profile not found',
//       });
//     }

//     // Create the user contact submission
//     const contact = await prisma.userContact.create({
//       data: {
//         profileId,
//         inquiryType,
//         subject,
//         message,
//         contactPreference: contactPreference || 'EMAIL',
//         urgency: urgency || 'NORMAL',
//         pageUrl,
//         status: 'NEW',
//       },
//     });

//     // Send email notifications
//     sendUserContactNotification(
//       {
//         id: contact.id,
//         profileId,
//         profileName: profile.profileName,
//         userEmail: profile.user.UserEmail[0].email,
//         userName: `${profile.user.firstName} ${profile.user.lastName}`,
//         inquiryType,
//         subject,
//         message,
//         contactPreference: contactPreference || 'EMAIL',
//         urgency: urgency || 'NORMAL',
//         createdAt: contact.createdAt,
//       },
//       locale,
//     ).catch((error) => {
//       console.error('Failed to send user contact email:', error);
//       // Don't throw - email failure shouldn't break the ticket submission
//     });

//     return res.status(201).json({
//       success: true,
//       message: 'Support ticket submitted successfully',
//       data: {
//         id: contact.id,
//         createdAt: contact.createdAt,
//       },
//     });
//   } catch (error: any) {
//     console.error('❌ Error submitting user contact form:', error);

//     return res.status(500).json({
//       success: false,
//       message: 'Failed to submit support ticket',
//       error: process.env['NODE_ENV'] === 'development' ? error.message : undefined,
//     });
//   }
// };
