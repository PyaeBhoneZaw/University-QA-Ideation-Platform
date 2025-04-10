import axios from "axios";
import React from "react";
import { Members, NewStaff, User } from "../types/user";
import { API_BASE_URL } from "../utils/apiConfig";
import toast from "react-hot-toast";
import { showErrorMessage, showSuccessMessage } from "../utils/toastUtils";

import { useUserStore } from "../stores/useUserStore";

const useAdmin = () => {
  const [members, setMembers] = React.useState<Members[]>([]);
  const { users, user, setUser, setUsers, setStaffLoading, clearUser } =
    useUserStore();
  const [loading, setLoading] = React.useState<boolean>(false);
  const [phoneNumError, setPhoneNumError] = React.useState(false);
  const [resetProcessing, setResetProcessing] = React.useState(false);
  // Retrieve all team members
  const getAllMembers = async () => {
    setLoading(true);

    try {
      const response = await axios.get(`${API_BASE_URL}/user`, {
        //headers: getAuthHeaders(),
        withCredentials: true,
      });

      if (response?.data.success) {
        setMembers(response?.data?.result?.users);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Create new staff
  const createNewStaff = async (onSuccess?: () => void) => {
    setStaffLoading(true);
    try {
      const payload = {
        fullname: user.fullname,
        password: user.password,
        email: user.email,
        phone: user.phone,
        role: user.role,
        departmentId: user.departmentId,
      };
      const response = await axios.post(`${API_BASE_URL}/user`, payload, {
        withCredentials: true,
      });

      console.log(response);

      if (response?.data.success) {
        toast.success("New team member added successfully!", { icon: "👏" });

        clearUser();

        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
    }
  };

  // Update staff
  const updateStaff = async (
    staffId: string,
    updatedData: Partial<User>,
    onSuccess?: () => void
  ) => {
    setStaffLoading(true);
    try {
      const response = await axios.put(
        `${API_BASE_URL}/user/${staffId}`,
        updatedData,
        {
          withCredentials: true,
        }
      );

      if (response?.data.success) {
        // setUsers(
        //   users.map((user) =>
        //     user.id === staffId ? { ...user, ...updatedData } : user
        //   )
        // );
        setUsers(updatedData as User[]);
        showSuccessMessage(`Staff updated`);
        getAllMembers();
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
      clearUser();
    }
  };

  // Delete staff
  const deleteStaff = async (staffId: string, onSuccess?: () => void) => {
    setStaffLoading(true);
    try {
      const response = await axios.delete(`${API_BASE_URL}/user/${staffId}`, {
        withCredentials: true,
      });

      if (response?.data.success) {
        setUsers(users.filter((user) => user.id !== staffId));
        showSuccessMessage("Staff deleted successfully!");
        getAllMembers();
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setStaffLoading(false);
    }
  };

  const handleUserFieldOnChange = (e: any) => {
    const { name, value } = e.target;

    // Handle phone validation
    if (name === "phone") {
      const phoneValue = Array.isArray(value) ? value[0] : value;
      if (/^[0-9]{10,}$/.test(phoneValue)) {
        setPhoneNumError(false);
      } else {
        setPhoneNumError(true);
      }
    }

    // console.log("CURRENT FIELD:", name);
    // console.log("CURRENT VALUE:", value);

    const actualValue = Array.isArray(value) ? value[0] : value;

    let updatedUser = {
      ...user,
      [name]: actualValue,
    };

    //console.log("Updated User:", updatedUser);
    setUser(updatedUser);

    //console.log("NEW USER DATA:", useUserStore.getState().user);
  };

  const resetPassword = async (staff: User, onSuccess?: () => void) => {
    setResetProcessing(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/auth/reset/${staff?.id}`,
        {},
        {
          withCredentials: true,
        }
      );
      if (response.data.success) {
        console.log(response?.data);
        showSuccessMessage(`Password reset for ${staff?.fullname}`);
        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      console.log(error);
      showErrorMessage(error);
    } finally {
      setResetProcessing(false);
    }
  };

  return {
    members,
    resetProcessing,
    getAllMembers,
    createNewStaff,
    updateStaff,
    deleteStaff,
    handleUserFieldOnChange,
    resetPassword,
    loading,
    phoneNumError,
  };
};

export default useAdmin;
