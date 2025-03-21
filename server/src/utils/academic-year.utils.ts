import { ApplicationState } from '../app-state';
import { AppError } from './errors.utils';

export async function assertAndReturnAcademicYear() {
  const instance = await ApplicationState.getInstance();
  const academicYear = instance.getCurrentAcademicYear();
  if (!academicYear) {
    throw new AppError('No academic year found', 500);
  }
  return academicYear;
}
