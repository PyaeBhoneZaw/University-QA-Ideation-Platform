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

export const useMyIdea = () => {
  const { idea, setIdea, clearIdea, idealist, setIdeasList } = useIdeaStore();
  const { user } = useAuthStore();

  const [myIdeas, setMyIdeas] = React.useState<DisplayIdea[]>([]);
  const { fetchIdeas } = useIdeas();

  //New Idea submission
  const submitNewIdea = async (
    e: React.FormEvent<HTMLFormElement>,
    onSuccess: () => void
  ) => {
    e.preventDefault();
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
      // Use fetch instead of Axios
      const response = await fetch(`${API_BASE_URL}/ideas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include", // Equivalent to withCredentials: true in Axios
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok && data?.success) {
        showSuccessMessage("Your idea is submitted");
        onSuccess();
        clearIdea();
        fetchIdeas();
      } else {
        throw new Error(data?.message || "Failed to submit idea.");
      }
    } catch (error: any) {
      console.error("Fetch error:", error);
      showErrorMessage(error.message);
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

    console.log("Edited idea:", editedIdea);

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
      // Use fetch instead of Axios
      const response = await fetch(`${API_BASE_URL}/ideas/${idea.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include", // Equivalent to withCredentials: true in Axios
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log(data);

      if (response.ok && data?.success) {
        showSuccessMessage("Idea edited!");
        onSuccess();
        clearIdea();
        fetchIdeas();
      } else {
        throw new Error(data?.message || "Failed to edit idea.");
      }
    } catch (error: any) {
      console.error("Fetch error:", error);
      showErrorMessage(error.message);
    } finally {
      setIdea({ submitLoading: false });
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
