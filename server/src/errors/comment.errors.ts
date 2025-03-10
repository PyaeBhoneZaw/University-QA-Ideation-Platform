import { AppError } from '../utils/errors.utils';

export class CommentNotFoundError extends AppError {
  constructor(commentId: number) {
    super(`Comment with ID ${commentId} not found`, 404);
  }
}
