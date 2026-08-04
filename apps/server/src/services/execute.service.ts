import axios from 'axios';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs/promises';
import os from 'os';
import { ENV } from '../config/env';
import { ExecuteRequest, ExecuteResponse, PistonExecuteResponse } from '@shared/types/compiler';
import { SUPPORTED_LANGUAGES } from '@shared/constants/languages';

const execAsync = promisify(exec);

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

    // 2. Try Piston API Execution
    try {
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

      // Check compile phase output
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
      // If Piston API returned an error or is whitelist-only, check for local fallback runner
      const isWhitelistError = axios.isAxiosError(error) && 
        (error.response?.data?.message?.includes('whitelist') || error.response?.status === 422 || error.response?.status === 403);

      if (isWhitelistError || error.code === 'ECONNABORTED' || error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
        console.warn(`[ExecuteService] Piston API unavailable/restricted. Attempting local runner for ${langConfig.id}...`);
        
        try {
          return await this.executeLocalFallback(langConfig.id, payload.code, startTime);
        } catch (fallbackError: any) {
          const executionDuration = Date.now() - startTime;
          const apiMsg = axios.isAxiosError(error)
            ? (error.response?.data?.message || error.message)
            : 'Piston API unreachable';

          return {
            success: false,
            stdout: '',
            stderr: `Piston Engine Notice: ${apiMsg}\n\nNote: Local system runner reported: ${fallbackError.message}`,
            output: `Piston Engine Notice: ${apiMsg}\n\nNote: Local system runner reported: ${fallbackError.message}`,
            executionTime: executionDuration,
            error: apiMsg
          };
        }
      }

      const executionDuration = Date.now() - startTime;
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

  /**
   * Local execution fallback for development environments when Piston API is restricted
   */
  private static async executeLocalFallback(
    langId: string,
    code: string,
    startTime: number
  ): Promise<ExecuteResponse> {
    const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'compiler-'));
    const isWin = os.platform() === 'win32';
    
    try {
      // 1. JavaScript & TypeScript
      if (langId === 'javascript' || langId === 'typescript') {
        const filePath = path.join(tmpDir, 'main.js');
        await fs.writeFile(filePath, code);
        const { stdout, stderr } = await execAsync(`node "${filePath}"`, { timeout: 8000 });
        const duration = Date.now() - startTime;
        
        return {
          success: true,
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          output: (stdout + stderr).trim(),
          executionTime: duration,
          exitCode: 0,
          status: 'Success (Local Runner)'
        };
      }

      // 2. Python
      if (langId === 'python') {
        const filePath = path.join(tmpDir, 'main.py');
        await fs.writeFile(filePath, code);
        const pythonCmd = isWin ? 'python' : 'python3';
        const { stdout, stderr } = await execAsync(`${pythonCmd} "${filePath}"`, { timeout: 8000 });
        const duration = Date.now() - startTime;
        
        return {
          success: true,
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          output: (stdout + stderr).trim(),
          executionTime: duration,
          exitCode: 0,
          status: 'Success (Local Runner)'
        };
      }

      // 3. C (using GCC)
      if (langId === 'c') {
        const srcPath = path.join(tmpDir, 'main.c');
        const exePath = path.join(tmpDir, isWin ? 'main.exe' : 'main');
        await fs.writeFile(srcPath, code);

        // Compile
        try {
          await execAsync(`gcc "${srcPath}" -o "${exePath}"`, { timeout: 8000 });
        } catch (compileErr: any) {
          const duration = Date.now() - startTime;
          return {
            success: false,
            stdout: '',
            stderr: compileErr.stderr || compileErr.message,
            output: compileErr.stderr || compileErr.message,
            executionTime: duration,
            exitCode: 1,
            status: 'Compilation Error'
          };
        }

        // Run compiled binary
        const { stdout, stderr } = await execAsync(`"${exePath}"`, { timeout: 8000 });
        const duration = Date.now() - startTime;
        return {
          success: true,
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          output: (stdout + stderr).trim(),
          executionTime: duration,
          exitCode: 0,
          status: 'Success (Local Runner)'
        };
      }

      // 4. C++ (using G++)
      if (langId === 'cpp') {
        const srcPath = path.join(tmpDir, 'main.cpp');
        const exePath = path.join(tmpDir, isWin ? 'main.exe' : 'main');
        await fs.writeFile(srcPath, code);

        // Compile
        try {
          await execAsync(`g++ "${srcPath}" -o "${exePath}"`, { timeout: 8000 });
        } catch (compileErr: any) {
          const duration = Date.now() - startTime;
          return {
            success: false,
            stdout: '',
            stderr: compileErr.stderr || compileErr.message,
            output: compileErr.stderr || compileErr.message,
            executionTime: duration,
            exitCode: 1,
            status: 'Compilation Error'
          };
        }

        // Run compiled binary
        const { stdout, stderr } = await execAsync(`"${exePath}"`, { timeout: 8000 });
        const duration = Date.now() - startTime;
        return {
          success: true,
          stdout: stdout.trim(),
          stderr: stderr.trim(),
          output: (stdout + stderr).trim(),
          executionTime: duration,
          exitCode: 0,
          status: 'Success (Local Runner)'
        };
      }

      throw new Error(`Java binary ('javac') is not pre-installed on this server. Please install JDK or configure a self-hosted Piston URL in PISTON_API_URL.`);

    } finally {
      await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    }
  }
}
