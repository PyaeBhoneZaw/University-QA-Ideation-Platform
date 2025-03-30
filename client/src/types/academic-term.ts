export interface AcademicTerm {
  id: number;
  academicYear: string;
  isActive: boolean;
  startDate: string;
  closureDate: string;
  finalDate: string;
}

export interface AcademicTermUpdate {
  id?: number;
  academicYear?: string;
  startDate?: string;
  closureDate: string;
  finalDate?: string;
}
