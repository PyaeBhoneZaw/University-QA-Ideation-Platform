import { AppError } from '../utils/errors.utils';

export class DepartmentWithSameNameError extends AppError {
  constructor(name: string) {
    super(`Name ${name} is already taken`, 409);
  }
}

export class DepartmentNotFoundError extends AppError {
  constructor(id: number) {
    super(`Department with id \`${id}\` not found`, 404);
  }
}
