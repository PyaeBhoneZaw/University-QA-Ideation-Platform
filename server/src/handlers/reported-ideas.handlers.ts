import { handler } from '../utils/handler.utils';
import {
  reportIdea,
  getReportedIdeas,
  updateReportedIdeaStatus,
  getReportedIdeaById,
} from '../services/reported-ideas.service';
import {
  ReportIdeaSchema,
  UpdateReportedIdeaStatusSchema,
} from '../schemas/reported-ideas.schemas';

export const reportIdeaHandler = handler(async (req, res) => {
  const result = await reportIdea(req.body as ReportIdeaSchema, req.user!.id);
  res.status(201).json({ success: true, result });
});

export const getReportedIdeasHandler = handler(async (req, res) => {
  const result = await getReportedIdeas();
  res.json({ success: true, result });
});

export const getReportedIdeaByIdHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await getReportedIdeaById(Number(id));
  if (!result) {
    res.status(404).json({ success: false, message: 'Idea not found' });
    return;
  }
  res.json({ success: true, result });
});

export const updateReportedIdeaStatusHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await updateReportedIdeaStatus(
    Number(id),
    req.body as UpdateReportedIdeaStatusSchema,
  );
  res.json({ success: true, result });
});
