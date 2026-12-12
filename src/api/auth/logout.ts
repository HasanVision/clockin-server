import type { RequestHandler } from 'express';

export const logout: RequestHandler = async (req, res) => {
  try {
    // 1. Destroy session (if exists)
    if (req.session) {
      await new Promise<void>((resolve, reject) => {
        req.session.destroy((err) => {
          if (err) reject(err);
          else resolve();
        });
      });
      res.clearCookie('connect.sid', { path: '/' });
    }

    // 2. Clear JWT cookie
    res.clearCookie('auth_token', {
      path: '/',
      httpOnly: true,
      secure: process.env['NODE_ENV'] === 'production',
      sameSite: 'lax',
    });

    // 3. Success response
    return res.status(200).json({ success: true, message: 'Logged out' });
  } catch (err) {
    console.error('Logout error:', err);
    return res.status(500).json({ success: false, message: 'Logout failed' });
  }
};
