import React, { useState } from "react";
import { Idea } from "../types/idea";
import { showErrorMessage, showSuccessMessage } from "../utils/toastUtils";
import axios from "axios";
import { getAuthHeaders } from "../utils/apiConfig";
import { useIdeaStore } from "../stores/useIdeaStore";

export const useIdeas = () => {
  const { idea, setIdea, clearIdea } = useIdeaStore();

  const API_URL = "http://localhost:3000/ideas";

  const submitNewIdea = async (e) => {
    e.preventDefault();
    const payload = {
      title: idea?.title,
      description: idea?.description,
      isAnonymous: idea?.isAnonymous,
      attachFile: idea?.attachFile,
      categoryId: idea?.categoryId,
    };
    try {
      const response = await axios.post(API_URL, payload, {
        headers: getAuthHeaders(),
        withCredentials: true,
      });
      console.log(response);
      if (response?.data?.success) {
        showSuccessMessage("Your idea is submitted");
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    }
  };

  return { idea, setIdea };
};
