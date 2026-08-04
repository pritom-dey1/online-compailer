import rateLimit from 'express-rate-limit';

export const executeRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute window
  max: 20, // max 20 execution requests per IP per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    output: '',
    stdout: '',
    stderr: 'Too many requests. Please wait a moment before running code again.',
    executionTime: 0,
    error: 'Rate limit exceeded. Maximum 20 executions per minute.'
  }
});
