import winstonLogger from '../../api/utils/logger.js';

// Compatibility wrapper for legacy logger usage
const logger = {
  // Map legacy .log() to .info()
  log: (...args) => winstonLogger.info(args.map(arg =>
    typeof arg === 'object' ? JSON.stringify(arg) : arg
  ).join(' ')),

  info: (...args) => winstonLogger.info(args.map(arg =>
    typeof arg === 'object' ? JSON.stringify(arg) : arg
  ).join(' ')),

  warn: (...args) => winstonLogger.warn(args.map(arg =>
    typeof arg === 'object' ? JSON.stringify(arg) : arg
  ).join(' ')),

  error: (...args) => winstonLogger.error(args.map(arg =>
    typeof arg === 'object' ? JSON.stringify(arg) : arg
  ).join(' ')),
};

export { logger };
