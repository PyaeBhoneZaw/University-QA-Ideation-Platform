export type UserRole = "admin" | "staff" | "coordinator" | "manager";

export interface User {
  id: string;
  fullname: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
}
