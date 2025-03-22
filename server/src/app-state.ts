import { AcademicYear } from '@prisma/client';
import prisma from './prisma';

export class ApplicationState {
  private static instance: ApplicationState;

  private constructor(private currentAcademicYear?: AcademicYear) {}

  public static async getInstance(): Promise<ApplicationState> {
    if (!ApplicationState.instance) {
      const academicYear = await prisma.academicYear.findFirst({
        orderBy: {
          startDate: 'desc',
        },
      });
      ApplicationState.instance = new ApplicationState(
        academicYear || undefined,
      );
    }
    return ApplicationState.instance;
  }

  public getCurrentAcademicYear(): AcademicYear | undefined {
    return this.currentAcademicYear;
  }
}
