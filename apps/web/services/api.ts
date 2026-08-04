import { createClient } from '@supabase/supabase-js';
import type { ExecuteRequest, ExecuteResponse } from '@shared/types/compiler';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function executeCode(payload: ExecuteRequest): Promise<ExecuteResponse> {
  try {
    const { data, error } = await supabase.functions.invoke<ExecuteResponse>('execute', {
      body: {
        language: payload.language,
        version: payload.version,
        code: payload.code,
        stdin: payload.stdin || '',
      },
    });

    if (error) {
      return {
        success: false,
        stdout: '',
        stderr: error.message || 'Edge Function invocation failed.',
        output: error.message || 'Execution failed.',
        executionTime: 0,
        error: error.message,
      };
    }

    return data as ExecuteResponse;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown client error occurred.';
    return {
      success: false,
      stdout: '',
      stderr: message,
      output: message,
      executionTime: 0,
      error: message,
    };
  }
}
