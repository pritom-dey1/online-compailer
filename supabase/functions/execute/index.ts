import { corsHeaders } from '../_shared/cors.ts';

interface ExecuteRequest {
  language: string;
  version: string;
  code: string;
  stdin?: string;
}

interface JDoodleRequest {
  clientId: string;
  clientSecret: string;
  script: string;
  stdin: string;
  language: string;
  versionIndex: string;
}

interface JDoodleResponse {
  output: string;
  statusCode: number;
  memory: string;
  cpuTime: string;
  error?: string;
}

const JDOODLE_API_URL = 'https://api.jdoodle.com/v1/execute';
const MAX_CODE_LENGTH = 50000;

Deno.serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ success: false, error: 'Method Not Allowed', output: '', stdout: '', stderr: '', executionTime: 0 }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  const startTime = Date.now();

  try {
    const body: ExecuteRequest = await req.json();

    // Validate required fields
    if (!body.language || !body.code) {
      return new Response(
        JSON.stringify({
          success: false,
          stdout: '',
          stderr: 'Language and code are required.',
          output: 'Language and code are required.',
          executionTime: 0,
          error: 'Invalid Request'
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate code length
    if (body.code.length > MAX_CODE_LENGTH) {
      return new Response(
        JSON.stringify({
          success: false,
          stdout: '',
          stderr: `Code exceeds the maximum limit of ${MAX_CODE_LENGTH} characters.`,
          output: `Code exceeds the maximum limit of ${MAX_CODE_LENGTH} characters.`,
          executionTime: 0,
          error: 'Code Too Long'
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Retrieve JDoodle credentials from Supabase secrets
    const clientId = Deno.env.get('JDOODLE_CLIENT_ID');
    const clientSecret = Deno.env.get('JDOODLE_CLIENT_SECRET');

    if (!clientId || !clientSecret) {
      return new Response(
        JSON.stringify({
          success: false,
          stdout: '',
          stderr: 'Execution engine is not configured. Please set JDOODLE_CLIENT_ID and JDOODLE_CLIENT_SECRET secrets.',
          output: 'Execution engine is not configured.',
          executionTime: 0,
          error: 'Missing API credentials'
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Build JDoodle request
    const jdoodleBody: JDoodleRequest = {
      clientId,
      clientSecret,
      script: body.code,
      stdin: body.stdin || '',
      language: body.language,
      versionIndex: body.version || '0'
    };

    // Call JDoodle Execute API
    const jdoodleResponse = await fetch(JDOODLE_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jdoodleBody),
      signal: AbortSignal.timeout(15000)
    });

    const executionTime = Date.now() - startTime;

    if (!jdoodleResponse.ok) {
      const errText = await jdoodleResponse.text();
      return new Response(
        JSON.stringify({
          success: false,
          stdout: '',
          stderr: `JDoodle API error (${jdoodleResponse.status}): ${errText}`,
          output: `JDoodle API error (${jdoodleResponse.status}): ${errText}`,
          executionTime,
          error: 'JDoodle API Error'
        }),
        { status: 422, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data: JDoodleResponse = await jdoodleResponse.json();

    // JDoodle statusCode: 200 = success, 401 = auth error, 429 = rate limit
    const isSuccess = data.statusCode === 200 && !data.error;
    const output = data.output || '';

    // Determine if the output contains error messages
    const hasRuntimeError = !isSuccess || (data.statusCode !== 200);

    return new Response(
      JSON.stringify({
        success: isSuccess,
        stdout: isSuccess ? output.trim() : '',
        stderr: !isSuccess ? output.trim() : '',
        output: output.trim(),
        executionTime,
        status: isSuccess ? 'Success' : 'Error',
        meta: {
          memory: data.memory,
          cpuTime: data.cpuTime
        }
      }),
      {
        status: isSuccess ? 200 : 422,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (err: unknown) {
    const executionTime = Date.now() - startTime;
    const message = err instanceof Error ? err.message : 'Unknown error occurred';
    const isTimeout = message.includes('timed out') || message.includes('AbortError');

    return new Response(
      JSON.stringify({
        success: false,
        stdout: '',
        stderr: isTimeout
          ? 'Execution timed out. Your code took too long to run (max 15s).'
          : `Internal error: ${message}`,
        output: isTimeout ? 'Execution timed out.' : `Internal error: ${message}`,
        executionTime,
        error: isTimeout ? 'Timeout' : message
      }),
      {
        status: isTimeout ? 408 : 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
