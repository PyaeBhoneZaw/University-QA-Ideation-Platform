import {
  CreateIdeaSchema,
  GetIdeasSchema,
  UpdateIdeaSchema,
} from '../schemas/idea.schemas';
import {
  createIdea,
  getIdeas,
  deleteIdea,
  updateIdea,
  getIdeaById,
} from '../services/idea.service';
import { handler } from '../utils/handler.utils';

export const createIdeaHandler = handler(async (req, res) => {
  const result = await createIdea(
    req.body as CreateIdeaSchema,
    req.user!.id
  );
  res.status(201).json({
    success: true,
    result,
  });
});

export const getIdeasHandler = handler(async (req, res) => {
  const result = await getIdeas(req.query as GetIdeasSchema);
  res.json({
    success: true,
    result,
  });
});

export const deleteIdeaHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await deleteIdea(Number(id), req.user!.id);
  res.json({
    success: true,
    result,
  });
});

export const updateIdeaHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await updateIdea(
    Number(id),
    req.body as UpdateIdeaSchema,
    req.user!.id
  );
  res.json({
    success: true,
    result,
  });
});

export const getIdeaByIdHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await getIdeaById(Number(id));
  res.json({
    success: true,
    result,
  });
}); 