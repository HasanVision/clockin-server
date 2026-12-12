import jwt from 'jsonwebtoken';
import { getJwtSecret, getJwtRefreshSecret } from './env';

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export const generateTokens = (
  userId: string,
  selectedProfileId?: string
): Tokens => {
  const jwtSecret = getJwtSecret();
  const refreshSecret = getJwtRefreshSecret();

  const payload = {
    userId,
    ...(selectedProfileId && { selectedProfileId }),
  };

  const accessToken = jwt.sign(payload, jwtSecret, { expiresIn: '15m' });

  const refreshToken = jwt.sign(payload, refreshSecret, { expiresIn: '7d' });

  return { accessToken, refreshToken };
};
