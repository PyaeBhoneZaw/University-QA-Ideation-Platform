import { AppError } from '../utils/errors.utils';

export class InvalidCredentialsError extends AppError {
  constructor() {
    super('Invalid credentials', 422);
  }
}
export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized access") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

