export type UserRole = "admin" | "staff" | "coordinator" | "manager";

export interface User {
  _id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}
