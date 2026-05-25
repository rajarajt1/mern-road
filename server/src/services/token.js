import jwt from 'jsonwebtoken';

export function signAccessToken(user) {
  return jwt.sign(
    {
      email: user.email
    },
    process.env.JWT_ACCESS_SECRET,
    {
      subject: String(user._id),
      expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m'
    }
  );
}

export function signRefreshToken(user) {
  return jwt.sign({}, process.env.JWT_REFRESH_SECRET, {
    subject: String(user._id),
    expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d'
  });
}

export function verifyRefresh(token) {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
}

export function refreshCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/api/v1/auth'
  };
}
