// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { EmailType } from '@prisma/client';

// export const SetAsPrimaryEmail: RequestHandler = async (req, res) => {
//   const { email } = req.body;
//   const userId = req.userId;
//   const prisma = await getPrisma();
//   try {
//     // 1️⃣ Get the email record the user wants to make primary
//     const secondaryEmailRecord = await prisma.userEmail.findFirst({
//       where: {
//         userId,
//         email,
//         type: EmailType.RECOVERY,
//         verifiedAt: { not: null }, // must be verified
//       },
//     });

//     if (!secondaryEmailRecord) {
//       res.status(404).json({
//         success: false,
//         message: 'Recovery email not found or not verified',
//       });
//       return;
//     }

//     // 2️⃣ Find the current primary email
//     const primaryEmailRecord = await prisma.userEmail.findFirst({
//       where: {
//         userId,
//         type: EmailType.PRIMARY,
//       },
//     });

//     if (!primaryEmailRecord) {
//       res.status(404).json({
//         success: false,
//         message: 'Primary email not found',
//       });
//       return;
//     }

//     const updateEmails = await prisma.$transaction(async (tx) => {
//       // First, set the current primary to TEMPORARY
//       await tx.userEmail.update({
//         where: { id: primaryEmailRecord.id },
//         data: { type: 'TEMPORARY' as EmailType },
//       });

//       // Then set the recovery email to PRIMARY
//       await tx.userEmail.update({
//         where: { id: secondaryEmailRecord.id },
//         data: { type: EmailType.PRIMARY },
//       });

//       // Finally, set the TEMPORARY email to RECOVERY
//       await tx.userEmail.update({
//         where: { id: primaryEmailRecord.id },
//         data: { type: EmailType.RECOVERY },
//       });
//     });

//     res.status(200).json({
//       success: true,
//       message: 'Primary email updated successfully',
//     });
//   } catch (error) {
//     console.error('Error swapping primary and recovery emails:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Server error updating emails',
//     });
//   }
// };
