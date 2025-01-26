import { login } from '../services/auth.service';
import { handler } from '../utils/handler.utils';

export const loginHandler = handler(async (req, res) => {
  const result = await login(req.body);
  res.cookie('sessionId', result.token, {
    expires: result.session.expiredAt,
    secure: process.env.NODE_ENV === 'production',
  });
  res.json({
    success: true,
    result,
  });
});
