import logger from '../utils/logger.js';
// AppError import removed

const sendErrorDev = (err, res) => {
    logger.error('ERROR 💥', err);
    res.status(err.statusCode).json({
        status: err.status,
        error: err,
        message: err.message,
        stack: err.stack
    });
};

const sendErrorProd = (err, res) => {
    // Operational, trusted error: send message to client
    if (err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message
        });
    } else {
        // Programming or other unknown error: don't leak details
        logger.error('ERROR 💥', err);
        res.status(500).json({
            status: 'error',
            message: 'Something went very wrong!'
        });
    }
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- Express 5.x requires all 4 params for error middleware
export default (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || 'error';

    if (process.env.NODE_ENV === 'development') {
        sendErrorDev(err, res);
    } else {
        const error = { ...err };
        error.message = err.message;

        // Future: Add specific error handlers here (e.g. CastError, JWTError)

        sendErrorProd(error, res);
    }
};
