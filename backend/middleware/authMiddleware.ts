import type { Request, Response, NextFunction } from 'express';
import ApiError from '../config/apiError.js';

export const apiKeyGuard = (req: Request, res: Response, next: NextFunction) => {
  // Postman/Frontend ke Headers se 'x-hero-key' nikal rahe hain
  const heroKey = req.headers['x-hero-key'];

  // Agar key missing hai ya galat hai
  if (!heroKey || heroKey !== 'secret-association-123') {
    // Direct ApiError feko - Global Error Handler isko handle kar lega!
    throw new ApiError(401, "Access Denied! S-Class Security Key missing or invalid.");
  }

  // Key sahi hai, chalo aage badho
  next();
};