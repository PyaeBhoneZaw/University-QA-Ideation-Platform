import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { useDepartmentStore } from "../../stores/useDepartmentsStore";
import { Department } from "../../types/department";

export const useDepartment = () => {
  const {
    departments,
    departmentLoading,
    departmentsLoading,
    setDepartmentLoading,
    setDepartmentsLoading,
    setDepartments,
    setDepartment,
    clearDepartment,
  } = useDepartmentStore();

  // Fetch Departments
  const fetchDepartments = async () => {
    setDepartmentsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/department`, {
        withCredentials: true,
      });
      console.log("Departments fetched", response.data.result.departments);
      if (response.data.success && response.data.result.departments) {
        setDepartments(response.data.result.departments);
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setDepartmentsLoading(false);
    }
  };

  const createDepartment = async (
    departmentName: string,
    onSuccess?: () => void
  ) => {
    setDepartmentLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/department`,
        { name: departmentName },
        { withCredentials: true }
      );
      if (response.data.success) {
        setDepartments([...departments, response.data.result]);
        showSuccessMessage(
          `New Deapartment added: ${response.data.result.name}`
        );
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setDepartmentLoading(false);
    }
  };

  const editDepartment = async (
    deparmenttId: number,
    updatedData: Partial<Department>,
    onSuccess?: () => void
  ) => {
    setDepartmentLoading(true);
    try {
      const response = await axios.put(
        `${API_BASE_URL}/department/${deparmenttId}`,
        updatedData,
        {
          withCredentials: true,
        }
      );
      if (response.data.success) {
        setDepartments(
          departments.map((department) =>
            department.id === deparmenttId
              ? { ...department, ...updatedData }
              : department
          )
        );
        showSuccessMessage(`Department updated: ${response.data.result.name}`);
        fetchDepartments();
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setDepartmentLoading(false);
      clearDepartment();
    }
  };

  const delteDepartment = async (
    departmentId: number,
    onSuccess?: () => void
  ) => {
    setDepartmentLoading(true);
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/department/${departmentId}`,
        {
          withCredentials: true,
        }
      );
      if (response.data.success) {
        setDepartments(
          departments.filter((department) => department.id != departmentId)
        );
        fetchDepartments();
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setDepartmentLoading(false);
    }
  };

  const fetchDepartmentById = async (id: number) => {
    setDepartmentLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/department/${id}`, {
        withCredentials: true,
      });
      if (response.data.success) {
        setDepartment(response.data.result);
      }
    } catch (error) {
      showErrorMessage(error);
    } finally {
      setDepartmentLoading(false);
    }
  };

  return {
    departments,
    departmentsLoading,
    departmentLoading,
    fetchDepartments,
    createDepartment,
    editDepartment,
    delteDepartment,
    fetchDepartmentById,
  };
};
