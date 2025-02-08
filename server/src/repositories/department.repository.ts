import { dataSource } from '../data-source';
import { Department } from '../entities/department.entity';

export const departmentRepository = dataSource.getRepository(Department);
