export interface LanguageConfig {
  id: string;
  name: string;
  pistonLanguage: string;
  version: string;
  monacoLanguage: string;
  extension: string;
  starterCode: string;
  icon: string; // Lucide icon name or badge text
  color: string;
}

export interface ExecuteRequest {
  language: string;
  version: string;
  code: string;
  stdin?: string;
}

export interface ExecuteResponse {
  success: boolean;
  stdout: string;
  stderr: string;
  output: string;
  executionTime: number; // in milliseconds
  exitCode?: number;
  status?: string;
  error?: string;
}

export interface PistonExecuteResponse {
  language: string;
  version: string;
  run: {
    stdout: string;
    stderr: string;
    code: number;
    signal: string | null;
    output: string;
  };
  compile?: {
    stdout: string;
    stderr: string;
    code: number;
    signal: string | null;
    output: string;
  };
}
