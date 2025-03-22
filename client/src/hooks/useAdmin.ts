import axios from "axios";
import React from "react";
import { Members, NewStaff } from "../types/user";
import { API_BASE_URL } from "../utils/apiConfig";
import toast from "react-hot-toast";
import { showErrorMessage } from "../utils/toastUtils";

import { useUserStore } from "../stores/useUserStore";

const useAdmin = () => {
  const [members, setMembers] = React.useState<Members[]>([]);
  const { user, setUser, setStaffLoading, clearUser } = useUserStore();
  const [loading, setLoading] = React.useState<boolean>(false);
  const [phoneNumError, setPhoneNumError] = React.useState(false);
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

  return {
    members,
    getAllMembers,
    createNewStaff,
    handleUserFieldOnChange,
    loading,
    phoneNumError,
  };
};

export default useAdmin;
