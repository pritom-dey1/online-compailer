import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { ExecuteService } from '../services/execute.service';
import { ExecuteRequest } from '@shared/types/compiler';

export class ExecuteController {
  public static async handleExecute(
    req: Request<{}, {}, ExecuteRequest>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      // 1. Check for request validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((e) => e.msg).join('; ');
        res.status(400).json({
          success: false,
          stdout: '',
          stderr: errorMessages,
          output: errorMessages,
          executionTime: 0,
          error: 'Invalid Request Payload'
        });
        return;
      }

      const { language, version, code, stdin } = req.body;

      // 2. Additional sanitization & limit checks
      if (!code || code.trim().length === 0) {
        res.status(400).json({
          success: false,
          stdout: '',
          stderr: 'Code snippet cannot be empty.',
          output: 'Code snippet cannot be empty.',
          executionTime: 0,
          error: 'Empty Code Payload'
        });
        return;
      }

      // 3. Delegate to ExecuteService
      const result = await ExecuteService.executeCode({
        language,
        version,
        code,
        stdin
      });

      res.status(result.success ? 200 : 422).json(result);
    } catch (error) {
      next(error);
    }
  }
}
