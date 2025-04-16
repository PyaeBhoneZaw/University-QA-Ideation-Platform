import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import axios from "axios";
import { API_BASE_URL } from "../../utils/apiConfig";
import { useIdeaStore } from "../../stores/useIdeaStore";
import React from "react";
import toast from "react-hot-toast";
import { SelectChangeEvent } from "@mui/material";
import { useAuthStore } from "../../stores/useAuthStore";
import { DisplayIdea } from "../../types/idea";
import { useIdeas } from "./useIdeas";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Retry logic
const axiosRetry = async (apiCall: any, retries = 3) => {
  let lastError;

  for (let i = 0; i < retries; i++) {
    try {
      return await apiCall();
    } catch (error) {
      console.log(`Attempt ${i + 1} failed, retrying...`, error);
      lastError = error;
      // Wait a bit before retrying
      await new Promise((resolve) =>
        setTimeout(resolve, 1000 * Math.pow(2, i))
      );
    }
  }

  throw lastError;
};

export const useMyIdea = () => {
  const { idea, setIdea, clearIdea, idealist, setIdeaOnFeed } = useIdeaStore();
  const { user } = useAuthStore();

  const [myIdeas, setMyIdeas] = React.useState<DisplayIdea[]>([]);
  const { debouncedFetchIdeas } = useIdeas();

  //New Idea submission
  const submitNewIdea = async (
    e: React.FormEvent<HTMLFormElement>,
    onSuccess: () => void
  ) => {
    e.preventDefault();
    const trimmedTitle = idea.title.trim();
    const trimmedDescription = idea.description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      toast.error("Title and description cannot be empty or whitespace.", {
        icon: "⚠️",
        id: "idea-submission-error",
      });
      return;
    }
    setIdea({ submitLoading: true });

    if (!idea.termsChecked) {
      toast.error(
        "You need to agree to the terms and conditions to submit your idea!",
        { icon: "⚠️" }
      );
      setIdea({ submitLoading: false });
      return;
    }

    let fileUrl: string = "";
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

    try {
      console.log(`Submit idea request started: ${new Date().toISOString()}`);

      const response = await axiosRetry(() => api.post("/ideas", payload));

      console.log(`Submit idea request completed: ${new Date().toISOString()}`);
      console.log(response.data);

      if (response.data?.success) {
        showSuccessMessage("Your idea is submitted");
        onSuccess();
        clearIdea();
        debouncedFetchIdeas();
      } else {
        throw new Error(response.data?.message || "Failed to submit idea.");
      }
    } catch (error: any) {
      console.error("Axios error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to submit idea";
      showErrorMessage(errorMessage);
    } finally {
      setIdea({ submitLoading: false });
    }
  };

  //Edit Existing Idea
  const editNewIdea = async (
    e: React.FormEvent<HTMLFormElement>,
    editedIdea: any,
    onSuccess: () => void
  ) => {
    e.preventDefault();

    const trimmedTitle = idea.title.trim();
    const trimmedDescription = idea.description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      toast.error("Title and description cannot be empty or whitespace.", {
        icon: "⚠️",
        id: "idea-submission-error",
      });
      return;
    }

    setIdea({ submitLoading: true });

    if (!idea.termsChecked) {
      toast.error(
        "You need to agree to the terms and conditions to submit your idea!",
        { icon: "⚠️" }
      );
      setIdea({ submitLoading: false });
      return;
    }

    let fileUrl: string = editedIdea.attachedFile
      ? editedIdea.attachedFile
      : "";
    if (editedIdea.rawFile) {
      fileUrl = await uploadFile(editedIdea.rawFile);
    }

    const payload = {
      title: editedIdea?.title,
      description: editedIdea?.description,
      isAnonymous: editedIdea?.isAnonymous,
      attachedFile: fileUrl,
      categoryIds: editedIdea?.categoryIds,
    };

    console.log(payload);

    try {
      console.log(`Edit idea request started: ${new Date().toISOString()}`);

      const response = await axiosRetry(() =>
        api.put(`/ideas/${idea.id}`, payload)
      );

      //console.log(`Edit idea request completed: ${new Date().toISOString()}`);
      //console.log(response.data);

      if (response.data?.success) {
        showSuccessMessage("Idea edited!");
        onSuccess();
        clearIdea();
        console.log(response.data);
        setIdeaOnFeed(response?.data?.result);
        debouncedFetchIdeas();
      } else {
        throw new Error(response.data?.message || "Failed to edit idea.");
      }
    } catch (error: any) {
      //console.error("Axios error:", error);
      const errorMessage =
        error.response?.data?.message || error.message || "Failed to edit idea";
      showErrorMessage(errorMessage);
    } finally {
      setIdea({ submitLoading: false });
    }
  };

  //Upload Document
  const uploadFile = async (file: File): Promise<string> => {
    if (file.size > 15 * 1024 * 1024) {
      toast.error(
        "File size is too large. Please upload a file that is 15MB or less."
      );
      return "";
    }

    try {
      console.log(`File upload started: ${new Date().toISOString()}`);

      const formData = new FormData();
      formData.append("file", file);

      // Use custom axios
      const uploadInstance = axios.create({
        baseURL: API_BASE_URL,
        timeout: 120000,
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const response = await axiosRetry(() =>
        uploadInstance.post("/ideas/upload", formData)
      );

      console.log(`File upload completed: ${new Date().toISOString()}`);
      console.log(response.data);

      if (response?.data?.success && response?.data?.result.url) {
        return response?.data?.result.url;
      }
    } catch (error: any) {
      console.error("File upload error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to upload file";
      showErrorMessage(errorMessage);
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

  const getMySubmittedIdeas = () => {
    if (!user) return;

    const myIdeas = idealist.filter(
      (idea) => idea?.authorId === Number(user?.id)
    );
    setMyIdeas(myIdeas);
  };

  return {
    idea,
    myIdeas,
    setIdea,
    handleIdeaChange,
    handleSelectChange,
    submitNewIdea,
    editNewIdea,
    handleFileChange,
    handleFileRemove,
    getMySubmittedIdeas,
  };
};
