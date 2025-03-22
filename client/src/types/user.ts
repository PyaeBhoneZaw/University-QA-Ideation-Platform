export type UserRole = "ADMIN" | "STAFF" | "QA_MANAGER" | "QA_COOR";

export interface User {
  id: number | undefined;
  fullname: string;
  email: string;
  phone: string;
  role: UserRole;
  departmentId: number;
}

export interface NewStaff {
  fullname: string;
  password: string;
  email: string;
  phone: string;
  role: string;
  departmentId: number;
}

export interface Members {
  id: number;
  role: string;
  fullname: string;
  email: string;
  phone: string;
  departmentId: number | null;
}
