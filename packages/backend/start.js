import logger from './api/utils/logger.js';

process.on('uncaughtException', err => {
  logger.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  logger.error(err);
  process.exit(1);
});

import app from './api/server.js';
import dotenv from 'dotenv';

dotenv.config({ path: '../../.env', override: false });

const PORT = process.env.BACKEND_PORT || 3000;

const server = app.listen(PORT, () => {
  logger.info(`LOCAL DEV: API server running on http://localhost:${PORT}`);
});

process.on('unhandledRejection', err => {
  logger.error('UNHANDLED REJECTION! 💥 Shutting down...');
  logger.error(err);
  server.close(() => {
    process.exit(1);
  });
});
