import {
  thumbsDown,
  thumbsUp,
  getVotesByIdeaId,
  getVoteCountByIdeaId,
} from '../services/vote.service';
import { handler } from '../utils/handler.utils';

export const thumbsUpHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };

  const result = await thumbsUp({
    userId: req.user!.id,
    ideaId: Number(id),
  });

  res.json({
    success: true,
    result,
  });
});

export const thumbsDownHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };

  const result = await thumbsDown({
    userId: req.user!.id,
    ideaId: Number(id),
  });

  res.json({
    success: true,
    result,
  });
});

export const getVotesByIdeaIdHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };

  const votes = await getVotesByIdeaId(Number(id));

  res.json({
    success: true,
    result: votes,
  });
});

export const getVoteCountByIdeaIdHandler = handler(async (req, res) => {
  const { id } = req.params as { id: string };

  const result = await getVoteCountByIdeaId(Number(id));

  res.json({
    success: true,
    result,
  });
});
