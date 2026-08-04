import axios from 'axios';
import { ENV } from '../config/env';
import { ExecuteRequest, ExecuteResponse, PistonExecuteResponse } from '@shared/types/compiler';
import { SUPPORTED_LANGUAGES } from '@shared/constants/languages';

export class ExecuteService {
  public static async executeCode(payload: ExecuteRequest): Promise<ExecuteResponse> {
    const startTime = Date.now();

    // 1. Find language configuration
    const langConfig = SUPPORTED_LANGUAGES.find(
      (l) => l.id.toLowerCase() === payload.language.toLowerCase() ||
             l.pistonLanguage.toLowerCase() === payload.language.toLowerCase()
    );

    if (!langConfig) {
      return {
        success: false,
        stdout: '',
        stderr: `Unsupported language: '${payload.language}'.`,
        output: `Unsupported language: '${payload.language}'.`,
        executionTime: 0,
        error: `Language '${payload.language}' is not supported.`
      };
    }

    const pistonLanguage = langConfig.pistonLanguage;
    const version = payload.version || langConfig.version;
    const filename = `main.${langConfig.extension}`;

    // 2. Prepare Piston Request Body
    const pistonBody = {
      language: pistonLanguage,
      version: version,
      files: [
        {
          name: filename,
          content: payload.code
        }
      ],
      stdin: payload.stdin || ''
    };

    try {
      // 3. Call Piston API endpoint with timeout
      const response = await axios.post<PistonExecuteResponse>(
        `${ENV.PISTON_API_URL}/execute`,
        pistonBody,
        {
          headers: { 'Content-Type': 'application/json' },
          timeout: ENV.EXECUTION_TIMEOUT_MS
        }
      );

      const executionDuration = Date.now() - startTime;
      const data = response.data;

      // Check compile phase output first (for languages like C, C++, Java)
      const compileErr = data.compile?.stderr || (data.compile?.code !== 0 ? data.compile?.output : '');
      const compileOut = data.compile?.stdout || '';

      const runErr = data.run?.stderr || '';
      const runOut = data.run?.stdout || '';
      const fullOutput = data.run?.output || data.compile?.output || '';

      const isSuccess = (data.compile ? data.compile.code === 0 : true) && (data.run ? data.run.code === 0 : true);

      return {
        success: isSuccess,
        stdout: runOut || compileOut,
        stderr: compileErr ? `${compileErr}\n${runErr}`.trim() : runErr,
        output: fullOutput.trim(),
        executionTime: executionDuration,
        exitCode: data.run?.code ?? data.compile?.code ?? 0,
        status: isSuccess ? 'Success' : 'Execution Failed'
      };

    } catch (error: any) {
      const executionDuration = Date.now() - startTime;

      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
          return {
            success: false,
            stdout: '',
            stderr: 'Execution timed out. Maximum limit is 10 seconds.',
            output: 'Execution timed out. Maximum limit is 10 seconds.',
            executionTime: executionDuration,
            error: 'Request Timeout'
          };
        }

        const apiMsg = error.response?.data?.message || error.message;
        return {
          success: false,
          stdout: '',
          stderr: `Piston Execution Engine Error: ${apiMsg}`,
          output: `Piston Execution Engine Error: ${apiMsg}`,
          executionTime: executionDuration,
          error: apiMsg
        };
      }

      return {
        success: false,
        stdout: '',
        stderr: 'An internal error occurred during code execution.',
        output: 'An internal error occurred during code execution.',
        executionTime: executionDuration,
        error: error.message || 'Unknown execution failure'
      };
    }
  }
}
