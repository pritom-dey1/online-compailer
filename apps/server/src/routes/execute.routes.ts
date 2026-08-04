import { Router } from 'express';
import { body } from 'express-validator';
import { ExecuteController } from '../controllers/execute.controller';
import { executeRateLimiter } from '../middlewares/rateLimit.middleware';
import { ENV } from '../config/env';

const router = Router();

router.post(
  '/execute',
  executeRateLimiter,
  [
    body('language')
      .isString()
      .trim()
      .notEmpty()
      .withMessage('Language identifier is required'),
    body('code')
      .isString()
      .notEmpty()
      .withMessage('Code is required')
      .isLength({ max: ENV.MAX_CODE_LENGTH })
      .withMessage(`Code exceeds maximum character limit of ${ENV.MAX_CODE_LENGTH}`),
    body('version')
      .optional()
      .isString()
      .trim(),
    body('stdin')
      .optional()
      .isString()
  ],
  ExecuteController.handleExecute
);

export default router;
