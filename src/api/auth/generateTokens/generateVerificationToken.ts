import * as crypto from 'crypto';
import { getPrisma } from 'src/db/prisma.service';

export const generateMagicOTBToken = async (userId: string, email: string) => {
  try {
    const token = crypto.randomInt(100_000, 1_000_000).toString();
    const expiresAt = new Date(Date.now() + 3600 * 1000); // Token expires in 1 hour
    const prisma = await getPrisma();

    const existingToken = await prisma.busToken.findFirst({
      where: {
        email,
        tokenType: 'EMAIL_VERIFICATION',
      },
    });

    if (existingToken) {
      await prisma.busToken.delete({
        where: { id: existingToken.id },
      });
    }
    const newToken = await prisma.busToken.create({
      data: {
        userId,
        token,
        email,
        tokenType: 'EMAIL_VERIFICATION',
        expiresAt,
      },
    });

    return newToken;
  } catch (error) {
    console.error('Error generating magic verification token:', error);
    throw new Error('Could not generate magic verification token. Please try again later.');
  }
};
