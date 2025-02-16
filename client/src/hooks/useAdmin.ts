import axios from "axios";
import React from "react";
import { Members, NewStaff } from "../types/user";
import { API_BASE_URL, getAuthHeaders } from "../utils/apiConfig";
import toast from "react-hot-toast";

const useAdmin = () => {
  const [members, setMembers] = React.useState<Members[]>([]);

  const [newStaff, setNewStaff] = React.useState<NewStaff>({
    fullName: "",
    password: "",
    email: "",
    phone: "",
    role: "",
    departmentId: "",
  });

  //retrieve all team members
  const getAllMembers = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/user`, {
        headers: getAuthHeaders(),
      });

      if (response && response?.success) {
        setMembers((prev) => [...prev, response.data]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  //create new staff
  const createNewStaff = async () => {
    try {
      const response = await axios.post(`${API_BASE_URL}/user`, newStaff, {
        headers: authHeaderConfig(),
      });
      if (response && response?.success) {
        toast.success("New team member added successfully!", {
          icon: "👏",
        });
      }
    } catch (error) {
      let errorMsg = "Something went wrong. Please try again later!";
      if (error && error?.message) {
        errorMsg = error?.message;
      }
      toast.error(errorMsg);
    }
  };

  return {
    members,
    newStaff,
    getAllMembers,
    createNewStaff,
  };
};

export default useAdmin;
