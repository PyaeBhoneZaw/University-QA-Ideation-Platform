export type UserRole = "admin" | "staff" | "coordinator" | "manager";

export interface User {
  id: string;
  fullname: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
}

export interface NewStaff {
  fullName: string;
  password: string;
  email: string;
  phone: string;
  role: string;
  departmentId: string;
}

export interface Members {
  id: number;
  role: string;
  fullname: string;
  email: string;
  phone: string;
  isDeleted: boolean;
  departmentId: number | null;
}
