import winston from 'winston';

const { combine, timestamp, json, colorize, simple, printf } = winston.format;

// logFormat removed (unused)

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp(),
    json()
  ),
  transports: [
    new winston.transports.Console({
      format: process.env.NODE_ENV === 'production'
        ? json()
        : combine(colorize(), simple())
    })
  ],
});

export default logger;
