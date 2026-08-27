import jwt from 'jsonwebtoken';
import { ENV } from '../config/env.js';
import { User } from '../models/User.js';
import { ApiResponse } from '../utils/apiResponse.js';

export async function authenticate(req, res, next) {
  try {
    let token = null;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) return ApiResponse.error(res, 'Authorization token missing', 401);

    const decoded = jwt.verify(token, ENV.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-passwordHash');

    if (!user) return ApiResponse.error(res, 'User session invalid', 401);

    req.user = user;
    next();
  } catch {
    return ApiResponse.error(res, 'Invalid or expired authorization token', 401);
  }
}