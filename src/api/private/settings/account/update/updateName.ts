// import { RequestHandler, Request, Response } from 'express';
// import { getPrisma } from 'src/db/prisma.service';
// import { UpdateNamePayloadSchema, UserInfoSchema } from '../../../../../zod';

// export const updateOwnerName: RequestHandler = async (req: Request, res: Response) => {
//   const payload = UpdateNamePayloadSchema.parse(req.body);

//   const userId = req.userId;
//   const prisma = await getPrisma();
//   try {
//     // Update the user and return required fields
//     const updatedUser = await prisma.user.update({
//       where: { id: userId },
//       data: {
//         firstName: payload.firstname,
//         lastName: payload.lastname,
//       },
//       select: {
//         id: true,
//         firstName: true,
//         lastName: true,
//       },
//     });

//     if (!updatedUser) {
//       res.status(404).json({ message: 'User not found' });
//       return;
//     }
//     const userEmails = await prisma.userEmail.findMany({
//       where: { id: updatedUser.id },
//       select: { email: true, type: true, verifiedAt: true },
//     });

//     const validatedResponse = UserInfoSchema.parse({
//       firstName: updatedUser.firstName,
//       lastName: updatedUser.lastName,
//       emails: userEmails,
//     });

//     // Return updated user
//     res.status(200).json({
//       success: true,
//       message: 'Updated successfully',
//       user: validatedResponse,
//     });
//   } catch (error) {
//     console.error('Error updating name:', error);
//     res.status(500).json({ message: 'Server error', error: (error as Error).message });
//   }
// };
