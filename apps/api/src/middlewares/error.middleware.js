import { ZodError } from 'zod';
import { ApiError } from '../utils/ApiError.js';
import { sendError } from '../utils/apiResponse.js';

const prismaErrors = {
  P2002: [409, 'Resource already exists'],
  P2003: [409, 'Related record does not exist'],
  P2025: [404, 'Resource not found'],
  P2028: [503, 'Database transaction failed, please retry'],
};

export function notFound(req, res) {
  sendError(res, 404, 'Route not found');
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    const errors = err.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return sendError(res, 400, 'Validation failed', errors);
  }
  if (err instanceof ApiError) return sendError(res, err.status, err.message);
  if (prismaErrors[err.code]) return sendError(res, ...prismaErrors[err.code]);
  if (err.name === 'PrismaClientInitializationError') {
    console.error(err);
    return sendError(res, 503, 'Database unavailable');
  }
  if (err.status >= 400 && err.status < 500) return sendError(res, err.status, 'Invalid request body');

  console.error(err);
  return sendError(res, 500, 'Internal server error');
}
