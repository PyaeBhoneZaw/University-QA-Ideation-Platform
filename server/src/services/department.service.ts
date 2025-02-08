import { DepartmentWithSameNameError } from '../errors/department.errors';
import { departmentRepository } from '../repositories/department.repository';
import { CreateDepartmentSchema } from '../schemas/department.schemas';

export const createDepartment = async (data: CreateDepartmentSchema) => {
  const departmentWithSameName = await departmentRepository.findOneBy({
    name: data.name,
  });
  if (departmentWithSameName) {
    throw new DepartmentWithSameNameError(data.name);
  }
  const department = departmentRepository.create(data);
  return departmentRepository.save(department);
};
