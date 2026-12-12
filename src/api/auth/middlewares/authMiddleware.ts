import type { Request, Response, NextFunction } from 'express';
import { getAuthData } from '../utils/getAuthData';

/**
 * Authentication middleware that always:
 * 1. Requires valid authentication
 * 2. Attaches full auth payload to req.auth
 * 3. Attaches userId and profileId directly to req
 * 4. Requires a selected profile
 */
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authData = getAuthData(req);

  // 1. Check authentication
  if (!authData) {
    res.status(401).json({
      success: false,
      error: 'Unauthorized',
    });
    return;
  }

  // 2. Check for profile requirement
  if (!authData.selectedProfileId) {
    res.status(400).json({
      success: false,
      error: 'No profile selected',
    });
    return;
  }

  // 3. Attach all auth data
  req.auth = authData;
  req.userId = authData.userId;
  req.profileId = authData.selectedProfileId;

  next();
}
