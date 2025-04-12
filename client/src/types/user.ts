import { Department } from "./department";

export type UserRole = "ADMIN" | "STAFF" | "QA_MANAGER" | "QA_COOR";

export interface User {
  id: number | undefined;
  fullname: string;
  email: string;
  phone: string;
  role: UserRole;
  departmentId: number;
  isBlocked: boolean;
  isDisabled: boolean;
  department: {
    id: number;
    name: string;
  };
}

export interface NewStaff {
  id: string;
  fullname: string;
  password: string;
  email: string;
  phone: string;
  role: UserRole;
  departmentId: number;
}

export interface Members {
  id: number;
  role: UserRole;
  fullname: string;
  email: string;
  phone: string;
  departmentId: number | null;
}

export interface autMeUser {
  id: number;
  role: string;
  fullname: string;
  email: string;
  phone: string;
  isDeleted: boolean;
  departmentId: number;
  views: number;
  isBlocked: boolean;
  isDisabled: boolean;
  department: Department;
}

export interface reportContributionStaff {
  id: number;
  name: string;
  email: string;
  lastLogin: string | null;
  ideaCount: number;
  commentCount: number;
  contributionPercentage: number;
}

export interface reportContributionDepartment {
  id: number;
  departmentName: string;
  totalMember: number;
  contributors: number;
  idea: number;
  comments: number;
  contributionRate: number;
}