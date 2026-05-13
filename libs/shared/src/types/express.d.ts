declare namespace Express {
  interface Request {
    /** Correlation ID attached by requestIdMiddleware */
    requestId?: string;
  }
}
