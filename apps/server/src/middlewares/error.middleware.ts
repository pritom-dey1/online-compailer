import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[Unhandled Error]:', err.stack || err.message);

  res.status(500).json({
    success: false,
    stdout: '',
    stderr: 'Internal Server Error encountered while processing execution.',
    output: 'Internal Server Error encountered while processing execution.',
    executionTime: 0,
    error: process.env.NODE_ENV === 'development' ? err.message : 'An unexpected backend error occurred.'
  });
}
