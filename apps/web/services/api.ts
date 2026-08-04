import axios from 'axios';
import { ExecuteRequest, ExecuteResponse } from '@shared/types/compiler';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds frontend timeout limit
});

export async function executeCode(payload: ExecuteRequest): Promise<ExecuteResponse> {
  try {
    const response = await apiClient.post<ExecuteResponse>('/execute', payload);
    return response.data;
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      if (error.response?.data) {
        return error.response.data as ExecuteResponse;
      }
      return {
        success: false,
        stdout: '',
        stderr: error.message || 'Failed to connect to execution server.',
        output: error.message || 'Network error: Backend server unavailable.',
        executionTime: 0,
        error: 'Network Failure'
      };
    }

    return {
      success: false,
      stdout: '',
      stderr: 'An unexpected error occurred on the client.',
      output: 'An unexpected error occurred on the client.',
      executionTime: 0,
      error: error.message || 'Unknown Client Error'
    };
  }
}
