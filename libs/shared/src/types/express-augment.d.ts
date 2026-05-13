declare global {
  namespace Express {
    interface Request {
      /** Correlation id — set by requestIdMiddleware */
      requestId?: string;
      /** JWT payload sau JwtStrategy */
      user?: { sub: string; role: string };
    }
  }
}

export {};
