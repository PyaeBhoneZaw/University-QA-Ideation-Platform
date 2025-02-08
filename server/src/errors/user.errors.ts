import { AppError } from '../utils/errors.utils';

export class UserWithSameEmailError extends AppError {
  constructor(email: string) {
    super(`Email ${email} is already taken`, 409);
  }
}
