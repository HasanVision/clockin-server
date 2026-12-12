import type { Request } from 'express';

export const getParam = (req: Request, key: string): string | undefined => {
  const value = req.params[key];
  if (!value) return undefined;
  return Array.isArray(value) ? value[0] : value;
};

export const safeParam = (param: string | string[] | undefined): string | undefined => {
  if (!param) return undefined;
  return Array.isArray(param) ? param[0] : param;
};
