import { AppError } from '../utils/errors.utils';

export class TermsAndConditionsNotFoundError extends AppError {
  constructor() {
    super(`Terms and conditions not found`, 404);
  }
}
