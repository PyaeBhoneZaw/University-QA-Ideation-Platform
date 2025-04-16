import axios from "axios";
import { useCommentStore } from "../../stores/useCommentStore";
import { API_BASE_URL } from "../../utils/apiConfig";
import React from "react";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { CommentDisplay, Comment } from "../../types/comment";
import toast from "react-hot-toast";

export const useComment = () => {
  const [newComment, setNewComment] = React.useState<Comment>({
    ideaId: null,
    content: "",
    anonymous: false,
  });
  const [commentLoading, setCommentLoading] = React.useState(false);

  const {
    //List
    commentList,
    setCommentListLoading,
    populateCommentLists,
    clearEditedComment,
    addCommentToList,
    //Edit/Delete
    editedComment,
    setEditedComment,
    setEditedCommentLoading,
  } = useCommentStore();

  const addNewComment = async (ideaId: number) => {
    let trimmedCmmt = {
      ...newComment,
      content: newComment.content.trim(),
    };

    if (trimmedCmmt.content === "") {
      toast.error("Comment cannot be empty or whitespace.", {
        icon: "⚠️",
        id: "comment-error",
      });
      return;
    }
    setNewComment({
      ...trimmedCmmt,
      ideaId: ideaId,
    });
    console.log("Populated Comment:", newComment);
    setCommentLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/comment`, newComment, {
        withCredentials: true,
      });

      if (response?.data?.success) {
        const { idea, ...commentData } = response?.data?.result;
        addCommentToList(commentData);
      }
      console.log(response.data.success);
      setNewComment({
        ideaId: null,
        content: "",
        anonymous: false,
      });
      showSuccessMessage("New comment posted!");
      if (response.data.success) {
        fetchAllComments(ideaId);
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setCommentLoading(false);
    }
  };
  const updateComment = async (
    updatedCmmt: CommentDisplay,
    onSuccess?: () => void
  ) => {
    setEditedComment(updatedCmmt);
    setEditedCommentLoading(true);
    try {
      const payload = {
        content: editedComment.content,
        anonymous: editedComment.isAnonymous,
      };
      const response = await axios.put(
        `${API_BASE_URL}/comment/${editedComment?.id}`,
        payload,
        {
          withCredentials: true,
        }
      );
      console.log(response.data);
      if (response?.data?.success) {
        if (editedComment.ideaId !== null) {
          fetchAllComments(editedComment.ideaId);
        }
        clearEditedComment();
      }
      if (onSuccess) onSuccess();
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setEditedCommentLoading(false);
    }
  };

  const deleteComment = async (
    commentId: number,
    ideaId: number,
    onSuccess?: () => void
  ) => {
    setEditedCommentLoading(true);
    try {
      const response = await axios.delete(
        `${API_BASE_URL}/comment/${commentId}`,
        {
          withCredentials: true,
        }
      );
      if (response?.data?.success) {
        fetchAllComments(ideaId);
        showSuccessMessage("Comment Deleted!");

        if (onSuccess) onSuccess();
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setEditedCommentLoading(false);
    }
  };

  const fetchAllComments = async (ideaId: number) => {
    setCommentListLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/comment?ideaId=${ideaId}`,
        {
          withCredentials: true,
        }
      );
      console.log(response.data);
      if (response?.data?.success) {
        populateCommentLists(response.data.result.comments);
      }
    } catch (error: any) {
      console.error(error);
      showErrorMessage(error);
    } finally {
      setCommentListLoading(false);
      console.log("Total Comments:", commentList);
    }
  };

  const handleCommentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (editedComment) {
      setEditedComment({
        ...editedComment,
        [e.target.name]: e.target.value,
      });
    }
  };

  return {
    newComment,
    commentLoading,
    editedComment,
    setEditedComment,
    setNewComment,
    addNewComment,
    updateComment,
    deleteComment,
    fetchAllComments,
    handleCommentChange,
  };
};
