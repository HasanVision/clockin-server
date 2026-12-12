export function getJwtSecret(): string {
  const jwtSecret = process.env['JWT_SECRET'];
  if (!jwtSecret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return jwtSecret;
}
export const getJwtRefreshSecret = (): string => {
  const secret = process.env['REFRESH_TOKEN_SECRET'];
  if (!secret) {
    throw new Error('REFRESH_TOKEN_SECRET is not defined');
  }
  return secret;
};
