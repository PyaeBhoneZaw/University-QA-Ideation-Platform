import axios from "axios";
import React, { useState } from "react";
import {
  showErrorMessage,
  showInfoMessage,
  showSuccessMessage,
} from "../../utils/toastUtils";
import { API_BASE_URL } from "../../utils/apiConfig";

const useTerm = () => {
  const [htmlContent, setHtmlContent] = useState("");
  const [updatedDate, setUpdatedDate] = useState("");
  const [loading, setLoading] = React.useState<boolean>(false);
  const [addLoading, setAddLoading] = React.useState<boolean>(false);

  // Get T&C content
  const fetchTermsContent = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/terms-and-conditions`, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        console.log(response.data);
        if (response.data.result.updatedAt) {
          setUpdatedDate(response.data.result.updatedAt);
        }
        const content = response?.data?.result?.content;

        if (content !== null) {
          setHtmlContent(content);
        }
      }
      return response?.data;
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setLoading(false);
    }
  };

  // Post T&C content
  const postTermsContent = async (content: string): Promise<void> => {
    setAddLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/terms-and-conditions`,
        { content },
        { withCredentials: true }
      );

      if (response.data.success) {
        showSuccessMessage("New Terms & Condition added");
      }
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setAddLoading(false);
    }
  };

  return {
    loading,
    addLoading,
    htmlContent,
    updatedDate,
    fetchTermsContent,
    postTermsContent,
  };
};

export default useTerm;
