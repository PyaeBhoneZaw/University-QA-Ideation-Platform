import axios from "axios";
import React from "react";
import { Members, NewStaff } from "../types/user";
import { API_BASE_URL, getAuthHeaders } from "../utils/apiConfig";
import toast from "react-hot-toast";
import { SelectChangeEvent } from "@mui/material";
import { showErrorMessage } from "../utils/errorObject";
import { useAuthStore } from "../stores/useAuthStore";

const useAdmin = () => {
  const [members, setMembers] = React.useState<Members[]>([]);
  const [newStaff, setNewStaff] = React.useState<NewStaff>({
    fullname: "",
    password: "",
    email: "",
    phone: "",
    role: "STAFF",
    departmentId: 1,
  });

  const [loading, setLoading] = React.useState<boolean>(false);
  const [addLoading, setAddLoading] = React.useState<boolean>(false);
  const [phoneNumError, setPhoneNumError] = React.useState(false);
  // Retrieve all team members
  const getAllMembers = async () => {
    setLoading(true);

    try {
      const response = await axios.get(`${API_BASE_URL}/user`, {
        headers: getAuthHeaders(),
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
  const createNewStaff = async (e: React.FormEvent) => {
    e.preventDefault();

    setAddLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/user`, newStaff, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });

      console.log(response);

      if (response?.data.success) {
        toast.success("New team member added successfully!", {
          icon: "👏",
        });

        resetAddNewStaff();
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setAddLoading(false);
    }
  };

  // Reset  form
  const resetAddNewStaff = () => {
    setNewStaff({
      fullname: "",
      password: "",
      email: "",
      phone: "",
      role: "STAFF",
      departmentId: 1,
    });
  };

  const handleNewStaffOnChange = (e: any) => {
    const { name, value } = e.target;
    if (name === "phone") {
      if (/^[0-9]{10,}$/.test(value)) {
        setPhoneNumError(false);
        setNewStaff({ ...newStaff, phone: value });
      } else {
        setPhoneNumError(true);
      }
    }
    setNewStaff((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    console.log("NEW STAFF DATA:", newStaff);
  };

  return {
    members,
    newStaff,
    getAllMembers,
    createNewStaff,
    resetAddNewStaff,
    handleNewStaffOnChange,
    loading,
    addLoading,
    phoneNumError,
  };
};

export default useAdmin;
