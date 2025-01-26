import { AppError } from '../utils/errors.utils';

export class UserWithSameNameError extends AppError {
  constructor(name: string) {
    super(`Name ${name} is already taken`, 409);
  }
}
