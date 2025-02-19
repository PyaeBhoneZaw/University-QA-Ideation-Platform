import { GetDepartmentsSchema } from '../schemas/department.schemas';
import { getDepartments } from '../services/department.service';
import { handler } from '../utils/handler.utils';

export const getDepartmentsHandler = handler(async (req, res) => {
  const result = await getDepartments(req.query as GetDepartmentsSchema);
  res.json({
    success: true,
    result,
  });
});
