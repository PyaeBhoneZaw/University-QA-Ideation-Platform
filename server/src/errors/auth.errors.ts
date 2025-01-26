import { AppError } from '../utils/errors.utils';

export class InvalidCredentialsError extends AppError {
  constructor() {
    super('Invalid credentials', 422);
  }
}
