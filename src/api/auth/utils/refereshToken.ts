import { getPrisma } from 'src/db/prisma.service';
import { generateTokens } from './authTokens';
import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { getJwtRefreshSecret } from './env';
import { TokenPayload } from '../../../zod';

export const handleRefreshToken = async (req: Request, res: Response) => {
  try {
    const oldRefreshToken = req.cookies['refresh_token'];
    const prisma = await getPrisma();

    if (!oldRefreshToken) {
      console.warn('[RefreshToken] Missing refresh token');
      return res.status(401).json({ message: 'Refresh token missing' });
    }

    const decoded = jwt.verify(oldRefreshToken, getJwtRefreshSecret()) as TokenPayload;

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      console.warn('[RefreshToken] User no longer exists, ID:', decoded.userId);
      return res.status(401).json({ message: 'User no longer exists' });
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens(
      user.id,
      decoded.selectedProfileId,
    );

    res.cookie('auth_token', accessToken, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000, // 15 min
    });

    res.cookie('refresh_token', newRefreshToken, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      // path: '/auth/refresh',
    });

    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error('[RefreshToken] ❌ Error refreshing token:', error.message);
    console.error(error.stack);
    return res.status(401).json({ message: 'Invalid refresh token' });
  }
};
