import { AppError } from '../utils/errors.utils';

export class DepartmentWithSameNameError extends AppError {
  constructor(name: string) {
    super(`Name ${name} is already taken`, 409);
  }
}
