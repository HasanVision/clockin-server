// import { RequestHandler } from 'express';
// import bcrypt from 'bcryptjs';
// import { getPrisma } from 'src/db/prisma.service';

// export const updatePassword: RequestHandler = async (req, res) => {
//   const { password, newPassword } = req.body;
//   const userId = req.userId;
//   const prisma = await getPrisma();
//   if (!password || !newPassword) {
//     console.warn('⚠️ [updatePassword] Missing password fields', { userId });
//     res.status(400).json({
//       success: false,
//       message: 'Both current and new password are required',
//       code: 'MISSING_FIELDS',
//     });
//     return;
//   }

//   try {
//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//       select: { id: true, password: true },
//     });

//     if (!user) {
//       console.warn(`❌ [updatePassword] User not found`, { userId });
//       res.status(404).json({
//         success: false,
//         message: 'User not found',
//         code: 'USER_NOT_FOUND',
//       });
//       return;
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);

//     if (!isPasswordValid) {
//       console.warn('⚠️ [updatePassword] Current password is incorrect', {
//         userId,
//       });
//       res.status(409).json({
//         success: false,
//         message: 'Current password is incorrect',
//         code: 'INVALID_PASSWORD',
//       });
//       return;
//     }

//     if (password === newPassword) {
//       console.warn('⚠️ [updatePassword] New password matches current password', { userId });
//       res.status(400).json({
//         success: false,
//         message: 'New password must be different from current password',
//         code: 'PASSWORD_SAME_AS_CURRENT',
//       });
//       return;
//     }

//     const hashedNewPassword = await bcrypt.hash(newPassword, 10);

//     await prisma.user.update({
//       where: { id: userId },
//       data: { password: hashedNewPassword },
//     });

//     await prisma.session.deleteMany({
//       where: {
//         data: {
//           contains: `"userId":"${userId}"`,
//         },
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       message: 'Password updated successfully',
//     });
//   } catch {
//     res.status(500).json({
//       success: false,
//       message: 'Failed to update password',
//       code: 'INTERNAL_SERVER_ERROR',
//     });
//     return;
//   }
// };
