import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL, getAuthHeaders } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import React from "react";
import toast from "react-hot-toast";
import { SelectChangeEvent } from "@mui/material";

export const useMyIdea = () => {
  const { idea, setIdea, clearIdea } = useIdeaStore();
  const [categories, setCategories] = React.useState([]);

  //Retrieve categories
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

  //New Idea submission
  const submitNewIdea = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIdea({
      submitLoading: true,
    });
    let fileUrl: string = "";
    if (!idea.termsChecked) {
      toast.error(
        "You need to agree to the terms and conditions to submit your idea!",
        { icon: "⚠️" }
      );
      return;
    }

    if (idea.rawFile) {
      fileUrl = await uploadFile(idea.rawFile);
    }

    const payload = {
      title: idea?.title,
      description: idea?.description,
      isAnonymous: idea?.isAnonymous,
      attachedFile: fileUrl,
      categoryIds: idea?.categoryIds,
    };

    console.log(payload);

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
    } finally {
      setIdea({ submitLoading: false });
    }
  };

  //Edit Existing Idea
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

  //Upload Document in Idea Submission
  const uploadFile = async (file: File): Promise<string> => {
    if (file.size > 15 * 1024 * 1024) {
      toast.error(
        "File size is too large. Please upload a file that is 15MB or less."
      );
      return "";
    }
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        `${API_BASE_URL}/ideas/upload`,
        formData,
        {
          headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      console.log(response);

      if (response?.data?.success && response?.data?.result.url) {
        return response?.data?.result.url;
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
      return "";
    }
    return "";
  };

  //Handle Idea Form Field Changes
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
      const selectedFile = event.target.files[0];

      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];

      if (!allowedTypes.includes(selectedFile.type)) {
        alert("Only PDF, DOC, DOCX, and TXT files are allowed.");
        return;
      }

      console.log("Selected file:", selectedFile);
      setIdea({
        rawFile: selectedFile,
      });
    }
  };

  const handleFileRemove = () => {
    setIdea({
      rawFile: null,
    });
  };

  //Get categories on component mount
  React.useEffect(() => {
    getCategories();
  }, []);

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
