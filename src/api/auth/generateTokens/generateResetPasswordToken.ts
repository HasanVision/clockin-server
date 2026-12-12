import crypto from 'crypto';
import { getPrisma } from 'src/db/prisma.service';

export const generateResetPasswordToken = async (email: string): Promise<string> => {
  try {
    const prisma = await getPrisma();
    const token = crypto.randomUUID();
    const expires = new Date(Date.now() + 3600 * 1000); // 1-hour

    const existingToken = await prisma.busToken.findFirst({
      where: { email, tokenType: 'RESET_PASSWORD_VERIFICATION' },
    });

    if (existingToken) {
      await prisma.busToken.delete({
        where: { id: existingToken.id },
      });
    }
    const newResetToken = await prisma.busToken.create({
      data: {
        email,
        token,
        expiresAt: expires,
        tokenType: 'RESET_PASSWORD_VERIFICATION',
      },
    });

    return newResetToken.token;
  } catch (error) {
    console.error('Error generating reset password token:', error);
    throw new Error('Failed to generate reset password token');
  }
};
