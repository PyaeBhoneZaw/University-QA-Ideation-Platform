import axios from "axios";
import { useUserStore } from "../../../stores/useUserStore";
import { API_BASE_URL } from "../../../utils/apiConfig";
import { showErrorMessage } from "../../../utils/toastUtils";
import React from "react";

export const useCoordinatorReport = () => {
  const { setStaffsLoading, setUsers } = useUserStore();

  const fetchDepartmentStaff = async () => {
    setStaffsLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/user`, {
        withCredentials: true,
      });
      if (response?.data.success) {
        setUsers(response?.data?.result?.users);
      }
    } catch (error) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setStaffsLoading(false);
    }
  };

  return { fetchDepartmentStaff };
};
