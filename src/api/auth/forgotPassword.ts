import type { RequestHandler } from 'express';
import { generateResetPasswordToken } from './generateTokens/generateResetPasswordToken.js';
import { db } from '../../prisma/db';
import { sendResetPasswordEmail } from '../mail/auth/sendResetPasswordEmail.js';

const forgotPasswordHandler: RequestHandler = async (req, res) => {
  const { email, locale = 'en' } = req.body;
  const logPrefix = `[forgotPasswordHandler][${new Date().toISOString()}]`;

  if (!email) {
    console.warn(`${logPrefix} ⚠️ Missing email in request body.`);
    res.status(400).json({ message: 'Email is required' });
    return;
  }

  try {
    // ✅ 1. Replaced undefined 'prisma' with 'db'
    // ✅ 2. Replaced findUnique with .first() since 'email' is unique
    const userEmail = await db.orm.public.UserEmail.first({ email });

    if (!userEmail) {
      console.warn(`${logPrefix} ❌ No userEmail found for`, email);
      res.status(400).json({ message: 'userEmail does not exist' });
      return;
    }

    const token = await generateResetPasswordToken(email);

    await sendResetPasswordEmail(email, token, locale);

    res.status(200).json({ message: 'Reset password link sent to your email.' });
  } catch (error: any) {
    console.error(`${logPrefix} 💥 Error processing forgot password request:`, error);
    res.status(500).json({ message: 'An error occurred. Please try again later.' });
  }
};

export default forgotPasswordHandler;