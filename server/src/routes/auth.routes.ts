import { Router } from 'express';
import { validate } from '../middlewares/validate.middleware';
import { loginSchema } from '../schemas/auth.schemas';
import { loginHandler } from '../handlers/auth.handlers';

const authRoutes = Router();

authRoutes.post('/login', validate('body', loginSchema), loginHandler);

export default authRoutes;
