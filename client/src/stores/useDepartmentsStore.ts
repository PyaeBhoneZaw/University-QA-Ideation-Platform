import { create } from "zustand";
import { Department } from "../types/department";


type DepartmentState = {
  // Single department object
  department: Department | null;
  departmentLoading: boolean;
  setDepartment: (updatedDepartment: Partial<Department>) => void;
  setDepartmentLoading: (loading: boolean) => void;
  clearDepartment: () => void;

  // Department list
  departments: Department[];
  departmentsLoading: boolean;
  setDepartments: (departments: Department[]) => void;
  updateDepartmentList: (id: number, updatedDepartment: Partial<Department>) => void;
  clearDepartments: () => void;
  setDepartmentsLoading: (loading: boolean) => void;
};

export const useDepartmentStore = create<DepartmentState>((set) => ({
  // Single selected department
  department: null,
  departmentLoading: false,
  setDepartment: (updatedDepartment) =>
    set((state) => ({
      department: { ...state.department, ...updatedDepartment } as Department,
    })),
  setDepartmentLoading: (loading) => set({ departmentLoading: loading }),
  clearDepartment: () => set({ department: null }),

  // Department list
  departments: [],
  departmentsLoading: false,
  setDepartments: (departments) => set({ departments }),
  updateDepartmentList: (id, updatedDepartment) =>
    set((state) => ({
      departments: state.departments.map((department) =>
        department.id === id ? { ...department, ...updatedDepartment } : department
      ),
    })),
  setDepartmentsLoading: (loading) => set({ departmentsLoading: loading }),
  clearDepartments: () => set({ departments: [] }),
}));