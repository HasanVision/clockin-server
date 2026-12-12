import crypto from 'crypto';

import { getPrisma } from 'src/db/prisma.service';

export const generateUpdatePrimaryEmailVToken = async (
  userId: string,
  email: string,
): Promise<string> => {
  try {
    const token = crypto.randomInt(100_000, 1_000_000).toString();
    const expires = new Date(Date.now() + 3600 * 1000); // Token expires in 1 hour
    const prisma = await getPrisma();

    const existingToken = await prisma.busToken.findFirst({
      where: { userId, tokenType: 'PRIMARY_EMAIL_UPDATE_VERIFICATION' },
    });

    if (existingToken) {
      await prisma.busToken.delete({
        where: { id: existingToken.id },
      });
    }

    const newToken = await prisma.busToken.create({
      data: {
        email,
        userId,
        token,
        expiresAt: expires,
        tokenType: 'PRIMARY_EMAIL_UPDATE_VERIFICATION',
      },
    });

    return newToken.token;
  } catch (error) {
    console.error('Error generating update primary email verification token:', error);
    throw new Error('Failed to generate update primary email verification token');
  }
};
