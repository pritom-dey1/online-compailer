import dotenv from 'dotenv';
import path from 'path';

// Load .env from workspace root or current package
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  PISTON_API_URL: process.env.PISTON_API_URL || 'https://emkc.org/api/v2/piston',
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000',
  MAX_CODE_LENGTH: 50000, // 50KB max code limit
  EXECUTION_TIMEOUT_MS: 10000, // 10s request timeout
};
