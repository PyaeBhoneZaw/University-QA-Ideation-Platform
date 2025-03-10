import {
  CreateCommentSchema,
  GetCommentsSchema,
} from '../schemas/comment.schemas';
import { createComment, getComments } from '../services/comment.service';
import { handler } from '../utils/handler.utils';

export const createCommentHandler = handler(async (req, res) => {
  const comment = await createComment(
    req.body as CreateCommentSchema,
    req.user.id,
  );
  res.status(201).json({
    success: true,
    result: comment,
  });
});

export const getCommentsHandler = handler(async (req, res) => {
  const result = await getComments(req.query as unknown as GetCommentsSchema);
  res.json({
    success: true,
    result,
  });
});
