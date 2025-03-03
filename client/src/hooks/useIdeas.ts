import { showErrorMessage, showSuccessMessage } from "../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL, getAuthHeaders } from "../utils/apiConfig";
import { useIdeaStore } from "../stores/useIdeaStore";
import { Idea } from "../types/idea";
import React from "react";
import toast from "react-hot-toast";
import { SelectChangeEvent } from "@mui/material";

export const useIdeas = () => {
  const { idea, setIdea, clearIdea } = useIdeaStore();
  const [categories, setCategories] = React.useState([]);

  const getCategories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/categories`, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });
      if (response.data.result.categories && response.data?.success) {
        setCategories(response.data.result.categories);
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    }
  };

  const submitNewIdea = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(idea.termsChecked);
    if (!idea.termsChecked) {
      toast.error(
        "You need to agree to the terms and conditions to submit your idea!",
        {
          icon: "⚠️",
        }
      );
      return;
    }
    const payload = {
      title: idea?.title,
      description: idea?.description,
      isAnonymous: idea?.isAnonymous,
      attachedFile: idea?.attachedFile,
      categoryIds: [2, 3],
    };

    try {
      const response = await axios.post(`${API_BASE_URL}/ideas`, payload, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });

      console.log(response);

      if (response?.data?.success) {
        showSuccessMessage("Your idea is submitted");
      }
      clearIdea();
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    }
  };

  const editNewIdea = async (e) => {
    e.preventDefault();
    const payload = {
      title: idea?.title,
      description: idea?.description,
      isAnonymous: idea?.isAnonymous,
      attachedFile: idea?.attachedFile,
      categoryIds: idea?.categoryIds,
    };
    try {
      const response = await axios.put(`${API_BASE_URL}/${idea?.id}`, payload, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });
      console.log(response);
      if (response?.data?.success) {
        showSuccessMessage("Idea edited!");
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    }
  };

  const handleIdeaChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | { target: { name: string; value: any } }
  ) => {
    const { name, value } = e.target;
    let newValue: string | boolean | File;

    if (e.target instanceof HTMLInputElement) {
      const { type, checked } = e.target;
      if (type === "checkbox") {
        newValue = checked;
      } else if (value === "true") {
        newValue = true;
      } else if (value === "false") {
        newValue = false;
      } else {
        newValue = value;
      }
    } else {
      newValue = value;
    }

    setIdea({ [name]: newValue });
  };

  const handleSelectChange = (e: SelectChangeEvent<number[]>) => {
    const { value } = e.target;

    setIdea({
      categoryIds:
        typeof value === "string" ? value.split(",").map(Number) : value,
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];

      // Allowed file types
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];

      if (!allowedTypes.includes(file.type)) {
        alert("Only PDF, DOC, DOCX, and TXT files are allowed.");
        return;
      }

      // Bind file to idea state
      handleIdeaChange({ target: { name: "attachedFile", value: file } });
    }
  };

  const handleFileRemove = () => {
    handleIdeaChange({ target: { name: "attachedFile", value: null } });
  };

  React.useEffect(() => {
    getCategories();
  }, []);

  React.useEffect(() => {
    console.log(categories);
  }, [categories]);

  React.useEffect(() => {
    console.log(idea.termsChecked);
  }, [idea.termsChecked]);

  return {
    idea,
    categories,
    setIdea,
    handleIdeaChange,
    handleSelectChange,
    submitNewIdea,
    handleFileChange,
    handleFileRemove,
  };
};
