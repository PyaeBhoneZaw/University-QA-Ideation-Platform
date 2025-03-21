import {
  CreateDepartmentSchema,
  GetDepartmentsSchema,
  UpdateDepartmentSchema,
} from '../schemas/department.schemas';
import {
  getDepartments,
  deleteDepartment,
  updateDepartment,
  getDepartmentById,
  createDepartment,
} from '../services/department.service';
import { handler } from '../utils/handler.utils';

export const getDepartmentsHandler = handler(async (req, res) => {
  const result = await getDepartments(req.query as GetDepartmentsSchema);
  res.json({
    success: true,
    result,
  });
});

export const deleteDepartmentHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await deleteDepartment(Number(id));
  res.json({
    success: true,
    result,
  });
});

export const updateDepartmentHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await updateDepartment(
    Number(id),
    req.body as UpdateDepartmentSchema,
  );
  res.json({
    success: true,
    result,
  });
});

export const getDepartmentByIdHandler = handler(async (req, res) => {
  const { id } = req.params;
  const result = await getDepartmentById(Number(id));
  res.json({
    success: true,
    result,
  });
});

export const createDepartmentHandler = handler(async (req, res) => {
  const result = await createDepartment(req.body as CreateDepartmentSchema);
  res.json({
    success: true,
    result,
  });
});
