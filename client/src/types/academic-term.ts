export interface AcademicTerm {
    id: number;
    academicYear: string;
    startDate: Date;
    closureDate: Date;
    finalDate: Date;
}

export interface AcademicTermRequest {
    id?: number;
    academicYear?: string;
    startDate?: string;
    closureDate: string;
    finalDate?: string;
}
