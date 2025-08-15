const logger = require('../utils/logger');

/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  // Log the error
  logger.error(`${err.name}: ${err.message}`, {
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip,
  });

  // Default error status and message
  let statusCode = 500;
  let message = 'Internal Server Error';
  let errors = [];

  // Handle different types of errors
  switch (err.name) {
    case 'ValidationError':
      // Joi validation error
      statusCode = 400;
      message = 'Validation Error';
      errors = err.details ? err.details.map(detail => detail.message) : [err.message];
      break;

    case 'UnauthorizedError':
      // JWT authentication error
      statusCode = 401;
      message = 'Unauthorized';
      break;

    case 'ForbiddenError':
      // Permission error
      statusCode = 403;
      message = 'Forbidden';
      break;

    case 'NotFoundError':
      // Resource not found
      statusCode = 404;
      message = 'Resource Not Found';
      break;

    case 'ConflictError':
      // Resource conflict
      statusCode = 409;
      message = 'Resource Conflict';
      break;

    case 'DBError':
      // Database error
      statusCode = 500;
      message = 'Database Error';
      break;

    default:
      // Use provided status code if available
      if (err.statusCode) {
        statusCode = err.statusCode;
      }
      
      // Use provided message if available
      if (err.message && process.env.NODE_ENV !== 'production') {
        message = err.message;
      }
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    message,
    errors: errors.length ? errors : undefined,
    // Include stack trace in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = {
  errorHandler,
};

