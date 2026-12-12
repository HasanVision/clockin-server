// import type { RequestHandler } from 'express';
// import { AccountDeletionService } from './account-deletion.service';

// const deleteAccountController: RequestHandler = async (req, res) => {
//   const { password } = req.body;
//   const userId = req.userId;
//   const profileId = req.profileId;

//   if (!password) {
//     res.status(400).json({
//       success: false,
//       message: 'Password is required to delete account',
//     });
//     return;
//   }

//   // Validate userId exists
//   if (!userId) {
//     res.status(401).json({
//       success: false,
//       message: 'User not authenticated',
//     });
//     return;
//   }

//   try {
//     const result = await AccountDeletionService.softDeleteAccount(userId, profileId, password);

//     // Clear session after successful account deletion
//     if (req.session) {
//       await new Promise<void>((resolve, reject) => {
//         req.session.destroy((err) => {
//           if (err) reject(err);
//           else resolve();
//         });
//       });
//       res.clearCookie('connect.sid', { path: '/' });
//     }

//     // Clear JWT cookie
//     res.clearCookie('auth_token', {
//       path: '/',
//       httpOnly: true,
//       secure: process.env['NODE_ENV'] === 'production',
//       sameSite: 'lax',
//     });

//     res.clearCookie('refresh_token', {
//       path: '/',
//       httpOnly: true,
//       secure: process.env['NODE_ENV'] === 'production',
//       sameSite: 'lax',
//     });

//     res.status(200).json({
//       success: true,
//       message: 'Account deleted successfully',
//       data: result,
//     });
//   } catch (error: any) {
//     // Handle specific error types
//     if (error.message === 'User not found') {
//       res.status(404).json({
//         success: false,
//         message: 'User not found',
//       });
//       return;
//     }

//     if (error.message === 'Invalid password') {
//       res.status(401).json({
//         success: false,
//         message: 'Invalid password',
//       });
//       return;
//     }

//     // Handle other errors
//     console.error('Account deletion error:', error);
//     res.status(500).json({
//       success: false,
//       message: 'Failed to delete account. Please try again later.',
//     });
//   }
// };

// export default deleteAccountController;
