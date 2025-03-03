import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.middleware';
import { validate } from '../middlewares/validate.middleware';
import { termsAndConditionsSchema } from '../schemas/terms-and-conditions.schemas';
import { authorize } from '../middlewares/authorize.middleware';
import {
  getTermsAndConditionsHandler,
  createOrUpdateTermsAndConditionsHandler,
} from '../handlers/terms-and-conditions.handlers';

const termsAndConditionsRoutes = Router();

termsAndConditionsRoutes.get('/', getTermsAndConditionsHandler);

termsAndConditionsRoutes.post(
  '/',
  authenticate,
  validate('body', termsAndConditionsSchema),
  createOrUpdateTermsAndConditionsHandler,
);

export default termsAndConditionsRoutes;
