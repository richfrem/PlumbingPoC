// packages/backend/api/server.js (v4.3 - Serverless Clean)
import express from 'express';
import cors from 'cors';

// This is the ONLY place dotenv is configured. It is safe here.
// Netlify provides process.env, so this call is effectively ignored in production.
// Locally, it loads the .env file as needed.
import dotenv from 'dotenv';
dotenv.config({ path: '../../.env', override: false });
import logger from './utils/logger.js';
import AppError from './utils/appError.js';
import globalErrorHandler from './middleware/errorMiddleware.js';

import requestRoutes from './routes/requestRoutes.js';
import userRoutes from './routes/userRoutes.js';
import followUpRoutes from './routes/followUpRoutes.js';
import triageRoutes from './routes/triageRoutes.js';
import agentRoutes from './routes/agentRoutes.js';
import invoiceRoutes from './routes/invoiceRoutes.js';

const app = express();

const corsOptions = {
  origin: process.env.VITE_FRONTEND_BASE_URL,
};
app.use(cors(corsOptions));
app.use(express.json());

app.use('/api/requests', requestRoutes);
app.use('/api/follow-up', followUpRoutes);
app.use('/api/triage', triageRoutes);
app.use('/api/agents', agentRoutes);
app.use('/api', invoiceRoutes);
app.use('/api', userRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is healthy' });
});

// Catch-all 404 route disabled due to path-to-regexp v8+ compatibility issues
// app.all('/:path*', (req, res, next) => {
//   next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
// });

app.use(globalErrorHandler);

// The serverless wrapper will import this `app` object.
export default app;
