import { AppError } from '../utils/errors.utils';

export class IdeaNotFoundError extends AppError {
  constructor(id: number) {
    super(`Idea with id \`${id}\` not found`, 404);
  }
}

export class UnauthorizedIdeaActionError extends AppError {
  constructor(message: string) {
    super(message, 403);
  }
} 