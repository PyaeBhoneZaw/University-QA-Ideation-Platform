import {
  CreateCommentSchema,
  EditCommentSchema,
  GetCommentsSchema,
} from '../schemas/comment.schemas';
import {
  createComment,
  deleteComment,
  editComment,
  getCommentById,
  getComments,
} from '../services/comment.service';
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

export const getCommentByIdHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  res.json({
    success: true,
    result: await getCommentById(+id),
  });
});

export const editCommentHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  const comment = await editComment(+id, req.body as EditCommentSchema);
  res.json({
    success: true,
    result: comment,
  });
});

export const deleteCommentHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };
  const result = await deleteComment(+id);
  res.json({
    success: true,
    result,
  });
});
