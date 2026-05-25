import User from '../models/User.js';
import Progress from '../models/Progress.js';
import { AppError } from '../middleware/error.js';
import {
  refreshCookieOptions,
  signAccessToken,
  signRefreshToken,
  verifyRefresh
} from '../services/token.js';

function setRefreshCookie(res, token) {
  res.cookie('rt', token, refreshCookieOptions());
}

export async function register(req, res) {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });

  if (existing) {
    throw new AppError('Email already in use', 409);
  }

  const user = new User({ name, email, passwordHash: 'temp' });
  await user.setPassword(password);
  await user.save();
  await Progress.create({ user: user._id });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  setRefreshCookie(res, refreshToken);

  res.status(201).json({
    success: true,
    user,
    accessToken
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+passwordHash');

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  const valid = await user.verifyPassword(password);

  if (!valid) {
    throw new AppError('Invalid credentials', 401);
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  setRefreshCookie(res, refreshToken);

  res.json({
    success: true,
    user: user.toJSON(),
    accessToken
  });
}

export async function refresh(req, res) {
  const token = req.cookies.rt;

  if (!token) {
    throw new AppError('Missing refresh token', 401);
  }

  let payload;
  try {
    payload = verifyRefresh(token);
  } catch {
    throw new AppError('Invalid refresh token', 401);
  }

  const user = await User.findById(payload.sub);

  if (!user) {
    throw new AppError('User no longer exists', 401);
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  setRefreshCookie(res, refreshToken);

  res.json({
    success: true,
    user,
    accessToken
  });
}

export async function logout(_req, res) {
  res.clearCookie('rt', { path: '/api/v1/auth' });
  res.json({ success: true });
}

export async function me(req, res) {
  const user = await User.findById(req.user.id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json({ success: true, user });
}
