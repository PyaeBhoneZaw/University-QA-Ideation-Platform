import { TermsAndConditionsSchema } from '../schemas/terms-and-conditions.schemas';
import {
  getTermsAndConditions,
  createOrUpdateTermsAndConditions,
} from '../services/terms-and-conditions.service';
import { handler } from '../utils/handler.utils';

export const getTermsAndConditionsHandler = handler(async (req, res) => {
  const result = await getTermsAndConditions();
  res.json({
    success: true,
    result,
  });
});

export const createOrUpdateTermsAndConditionsHandler = handler(
  async (req, res) => {
    const userId = req.user!.id;
    const result = await createOrUpdateTermsAndConditions(
      req.body as TermsAndConditionsSchema,
      userId,
    );
    res.json({
      success: true,
      result,
    });
  },
);
