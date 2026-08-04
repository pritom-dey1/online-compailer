export interface LanguageConfig {
  id: string;
  name: string;
  jdoodleLanguage: string;
  version: string;
  monacoLanguage: string;
  extension: string;
  starterCode: string;
  icon: string;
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

// JDoodle API response format
export interface JDoodleResponse {
  output: string;
  statusCode: number;
  memory: string;
  cpuTime: string;
  compilationStatus?: string;
  error?: string;
}
