import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { ENV } from '../config/env.js';
import { ApiResponse } from '../utils/apiResponse.js';
import { validateRegisterInput, validateLoginInput } from '../validators/authValidator.js';

function generateToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, ENV.JWT_SECRET, {
    expiresIn: ENV.JWT_EXPIRES_IN,
  });
}

export async function register(req, res) {
  const errors = validateRegisterInput(req.body);
  if (errors.length > 0) {
    return ApiResponse.error(res, errors[0], 400, errors);
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return ApiResponse.error(res, 'An account with this email already exists.', 400);
  }

  const passwordHash = await User.hashPassword(password);
  const user = await User.create({ name, email, passwordHash });
  const token = generateToken(user);

  return ApiResponse.success(res, { token, user: user.toJSON() }, 'Registration successful', 201);
}

export async function login(req, res) {
  const errors = validateLoginInput(req.body);
  if (errors.length > 0) {
    return ApiResponse.error(res, errors[0], 400, errors);
  }

  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return ApiResponse.error(res, 'Invalid email or password.', 401);
  }

  const token = generateToken(user);
  return ApiResponse.success(res, { token, user: user.toJSON() }, 'Login successful');
}

export async function logout(req, res) {
  return ApiResponse.success(res, {}, 'Logged out successfully');
}

export async function getMe(req, res) {
  return ApiResponse.success(res, { user: req.user }, 'User profile retrieved');
}