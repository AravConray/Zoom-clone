const { validationResult } = require('express-validator');

function errorHandler(err, req, res, next) {
  // Log the error for debugging purposes
  console.error(err);

  // Handle express-validator errors
  if (err.array) {
    return res.status(400).json({
      error: 'ValidationError',
      message: err.message,
      details: err.array(),
    });
  }

  // Determine status code, default to 500
  const status = err.status || err.statusCode || 500;
  const isDev = process.env.NODE_ENV !== 'production';

  const response = {
    error: err.name || 'Error',
    message: err.message || 'An unexpected error occurred',
  };

  // Add stack trace in development mode for server errors
  if (status >= 500 && isDev) {
    response.stack = err.stack;
  }

  return res.status(status).json(response);
}

module.exports = errorHandler;