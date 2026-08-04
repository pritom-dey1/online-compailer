import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { ENV } from './config/env';
import executeRouter from './routes/execute.routes';
import { errorHandler } from './middlewares/error.middleware';

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: ['http://localhost:3000', ENV.CLIENT_URL],
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Body Parser Middleware with size limits
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Health Check Route
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'Online Compiler Backend API',
    environment: ENV.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api', executeRouter);

// Global Error Handler
app.use(errorHandler);

// Start Express Server
app.listen(ENV.PORT, () => {
  console.log(`🚀 Compiler API server listening on http://localhost:${ENV.PORT}`);
  console.log(`📡 Piston API proxy target: ${ENV.PISTON_API_URL}`);
});

export default app;
