import type { Request, Response, NextFunction } from 'express';

export const payloadSizeMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const originalSend = res.send;

  res.send = function (body) {
    if (typeof body === 'string' || Buffer.isBuffer(body)) {
      const sizeKB = Buffer.byteLength(body) / 1024;
      res.setHeader('X-Payload-Size-KB', sizeKB.toFixed(2));

    }
    return originalSend.apply(res);
  };

  next();
};
