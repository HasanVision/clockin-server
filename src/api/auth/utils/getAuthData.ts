import type { Request } from 'express';
import jwt from 'jsonwebtoken';
import { getJwtSecret } from './env';
import type { TokenPayload } from 'src/zod';

/**
 * Retrieves authentication data from either session or JWT token
 * @param req Express Request object
 * @returns AuthPayload if authenticated, null otherwise
 */
export function getAuthData(req: Request): TokenPayload | null {
  const sessionData = getSessionData(req);
  if (sessionData) {
    // console.debug('[Auth] Authenticated via session');
    return sessionData;
  }

  // Fall back to JWT
  const jwtData = getJwtData(req);
  if (jwtData) {
    console.debug('[Auth] Authenticated via JWT');
    return jwtData;
  }

  // console.debug('[Auth] No valid authentication found');
  return null;
}

/**
 * Extracts and verifies JWT from headers or cookies
 */
function getJwtData(req: Request): TokenPayload | null {
  const token = extractJwtToken(req);
  if (!token) return null;

  try {
    const jwtSecret = getJwtSecret();
    if (!jwtSecret) {
      console.error('[Auth] JWT secret not configured');
      return null;
    }

    const decoded = jwt.verify(token, jwtSecret) as TokenPayload;
    // console.debug('[Auth] JWT payload:', decoded);
    return decoded;
  } catch (err) {
    console.warn('[Auth] JWT verification failed:', err instanceof Error ? err.message : err);
    return null;
  }
}

/**
 * Extracts JWT token from either Authorization header or cookie
 */
function extractJwtToken(req: Request): string | null {
  // From Authorization header
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();   // ← safe, no index access
    if (token) return token;
  }

  // From cookie
  const cookieToken = req.cookies?.['auth_token'];
  if (cookieToken) {
    return cookieToken;
  }

  return null;
}
/**
 * Gets authentication data from session
 */
function getSessionData(req: Request): TokenPayload | null {
  if (!req.session.userId) return null;

  return {
    userId: req.session.userId,
    selectedProfileId: req.session.selectedProfileId,
  };
}
