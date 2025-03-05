import { AppError } from '../utils/errors.utils';

export class CategoryWithSameNameError extends AppError {
  constructor(name: string) {
    super(`Category with name ${name} already exists`, 409);
  }
}

export class CategoryNotFoundError extends AppError {
  constructor(id: number) {
    super(`Category with id \`${id}\` not found`, 404);
  }
}

export class CategoryInUseError extends AppError {
  constructor(id: number) {
    super(`Category with id ${id} cannot be deleted because it is being used in ideas`, 400);
  }
} 