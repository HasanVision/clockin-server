// import { RequestHandler } from 'express';
// import { getPrisma } from 'src/db/prisma.service';

// const verifyResetPasswordTokenHandler: RequestHandler = async (req, res) => {
//   const { token } = req.body;

//   if (!token) {
//     res.status(400).json({ message: 'Token is required' });
//     return;
//   }
//   const prisma = await getPrisma();

//   try {
//     const resetToken = await prisma.busToken.findUnique({
//       where: { token },
//     });

//     if (!resetToken) {
//       res.status(400).json({ message: 'Invalid token' });
//       return;
//     }

//     if (resetToken.expiresAt < new Date()) {
//       res.status(400).json({ message: 'Token has expired' });
//       return;
//     }

//     res.status(200).json({ message: 'Password reset successfully' });
//   } catch (error) {
//     console.error('Error verifying token:', error);
//     res.status(500).json({
//       message: 'An error occurred during token verification. Please try again later.',
//     });
//   }
// };

// export default verifyResetPasswordTokenHandler;
