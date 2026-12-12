// import { NextFunction } from 'express';
// import { Request, Response } from 'express';

// export class AppError extends Error {
//   public readonly statusCode: number;
//   public readonly isOperational: boolean;

//   constructor(message: string, statusCode = 500, isOperational = true) {
//     super(message);
//     this.statusCode = statusCode;
//     this.isOperational = isOperational;

//     Error.captureStackTrace(this, this.constructor);
//   }
// }

// export const errorHandler = (
//   error: Error,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   if (error instanceof AppError) {
//     return res.status(error.statusCode).json({
//       success: false,
//       message: error.message,
//     });
//   }

//   // Log unexpected errors
//   console.error('Unexpected error:', error);

//   return res.status(500).json({
//     success: false,
//     message: 'Internal server error',
//   });
// };
