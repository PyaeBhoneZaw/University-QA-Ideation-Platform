import { login } from '../services/auth.service';
import { handler } from '../utils/handler.utils';

const SESSION_COOKIE_NAME = 'session';

export const loginHandler = handler(async (req, res) => {
  const result = await login(req.body, req);
  console.log('result', result);
  res.cookie(SESSION_COOKIE_NAME, result.token, {
    expires: result.session.expiredAt,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  res.json({
    success: true,
    result,
  });
});

export const logoutHandler = handler(async (req, res) => {
  res.clearCookie(SESSION_COOKIE_NAME);
  res.json({
    success: true,
  });
});

export const getCurrentUserHandler = handler(async (req, res) => {
  res.json({
    success: true,
    result: req.user,
  });
});
