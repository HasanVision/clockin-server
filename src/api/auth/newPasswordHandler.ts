import { RequestHandler } from 'express';
import bcrypt from 'bcryptjs';
import { getPrisma } from 'src/db/prisma.service';
import { sendPasswordResetSuccessEmail } from '../mail/auth/sendPasswordResetSuccessEmail';

const newPasswordHandler: RequestHandler = async (req, res) => {
  console.info('🔄 [newPasswordHandler] Request received:', {
    hasToken: Boolean(req.body?.token),
    hasPassword: Boolean(req.body?.password),
    locale: req.body?.locale,
  });

  const { token, password, locale } = req.body;

  if (!token || !password) {
    console.warn('⚠️ [newPasswordHandler] Missing required fields:', {
      hasToken: Boolean(token),
      hasPassword: Boolean(password),
    });
    return res.status(400).json({ message: 'Token and new password are required.' });
  }

  // Mask token for safer logging (e.g., "abc123...xyz")
  const maskedToken = `${token.slice(0, 6)}...${token.slice(-4)}`;

  try {
    console.debug('🔌 [newPasswordHandler] Initializing Prisma client...');
    const prisma = await getPrisma();

    console.debug('🔍 [newPasswordHandler] Looking up reset token:', { maskedToken });
    const resetToken = await prisma.busToken.findUnique({
      where: { token },
    });

    if (!resetToken) {
      console.error('❌ [newPasswordHandler] Token not found:', { maskedToken });
      return res.status(400).json({ message: 'Invalid or expired token.' });
    }

    console.debug('✅ [newPasswordHandler] Token found:', {
      email: resetToken.email,
      expiresAt: resetToken.expiresAt,
    });

    if (resetToken.expiresAt < new Date()) {
      console.warn('⚠️ [newPasswordHandler] Token has expired:', {
        email: resetToken.email,
        expiresAt: resetToken.expiresAt,
        now: new Date(),
      });
      return res.status(400).json({ message: 'Token has expired.' });
    }

    console.debug('🔍 [newPasswordHandler] Fetching user email record:', {
      email: resetToken.email,
    });
    const userEmail = await prisma.userEmail.findUnique({
      where: { email: resetToken.email },
    });

    if (!userEmail) {
      console.error('❌ [newPasswordHandler] No user found for token email:', {
        email: resetToken.email,
        userId: resetToken.userId,
      });
      return res.status(404).json({ message: 'User not found.' });
    }

    console.debug('🔐 [newPasswordHandler] Hashing new password for user:', {
      userId: userEmail.id,
    });
    const hashedPassword = await bcrypt.hash(password, 10);

    console.debug('💾 [newPasswordHandler] Updating user password in database:', {
      userId: userEmail.id,
    });
    await prisma.user.update({
      where: { id: userEmail.id },
      data: { password: hashedPassword },
    });
    console.info('✅ [newPasswordHandler] Password updated in DB:', { userId: userEmail.id });

    console.debug('📧 [newPasswordHandler] Sending confirmation email:', {
      email: userEmail.email,
      locale,
    });
    await sendPasswordResetSuccessEmail(userEmail.email, locale);
    console.info('✅ [newPasswordHandler] Confirmation email sent:', { email: userEmail.email });

    console.debug('🗑️ [newPasswordHandler] Deleting used reset token:', { maskedToken });
    await prisma.busToken.delete({ where: { token } });
    console.info('✅ [newPasswordHandler] Reset token deleted:', { maskedToken });

    console.info('🎉 [newPasswordHandler] Password reset flow completed successfully:', {
      userId: userEmail.id,
    });
    return res.status(200).json({ message: 'Password reset successfully!' });
  } catch (error) {
    console.error('❌ [newPasswordHandler] Unexpected error during password reset:', {
      maskedToken,
      error: error instanceof Error ? { message: error.message, stack: error.stack } : error,
    });
    return res.status(500).json({ message: 'An error occurred. Please try again later.', error });
  }
};

export default newPasswordHandler;

// import { RequestHandler } from 'express';
// import bcrypt from 'bcryptjs';

// import { getPrisma } from 'src/db/prisma.service';
// import { sendPasswordResetSuccessEmail } from '../mail/auth/sendPasswordResetSuccessEmail';

// const newPasswordHandler: RequestHandler = async (req, res) => {
//   const { token, password, locale } = req.body;

//   if (!token || !password) {
//     console.warn('⚠️ Missing token or password:', { token, password });
//     return res.status(400).json({ message: 'Token and new password are required.' });
//   }

//   try {
//     const prisma = await getPrisma();
//     const resetToken = await prisma.busToken.findUnique({
//       where: { token },
//     });

//     if (!resetToken) {
//       console.error('❌ Token not found:', token);
//       return res.status(400).json({ message: 'Invalid or expired token.' });
//     }

//     if (resetToken.expiresAt < new Date()) {
//       console.warn('⚠️ Token has expired:', resetToken.expiresAt);
//       return res.status(400).json({ message: 'Token has expired.' });
//     }

//     const userEmail = await prisma.userEmail.findUnique({
//       where: { email: resetToken.email },
//     });

//     if (!userEmail) {
//       console.error('❌ No user found for this token:', resetToken.userId);
//       return res.status(404).json({ message: 'User not found.' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     await prisma.user.update({
//       where: { id: userEmail.id },
//       data: { password: hashedPassword },
//     });

//     await sendPasswordResetSuccessEmail(userEmail.email, locale);

//     await prisma.busToken.delete({ where: { token } });

//     return res.status(200).json({ message: 'Password reset successfully!' });
//   } catch (error) {
//     console.error('❌ Error in newPasswordHandler:', error);
//     return res.status(500).json({ message: 'An error occurred. Please try again later.', error });
//   }
// };

// export default newPasswordHandler;
