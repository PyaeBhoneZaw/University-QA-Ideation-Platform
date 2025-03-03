import { AppError } from '../utils/errors.utils';

export class IdeaNotFoundError extends AppError {
  constructor(id: number) {
    super(`Idea with id \`${id}\` not found`, 404);
  }
} 