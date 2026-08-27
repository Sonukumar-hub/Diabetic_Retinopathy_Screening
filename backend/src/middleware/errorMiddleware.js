import { ENV } from '../config/env.js';
import { ApiResponse } from '../utils/apiResponse.js';

export function errorHandler(err, req, res, next) {
  let statusCode = err.status || err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 413;
    message = 'File size exceeds maximum allowable limit of 10MB.';
  }

  return ApiResponse.error(
    res,
    message,
    statusCode,
    ENV.NODE_ENV === 'development' ? { stack: err.stack } : null
  );
}