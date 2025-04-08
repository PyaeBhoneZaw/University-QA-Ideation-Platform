import React, { useState } from "react";
import { API_BASE_URL } from "../utils/apiConfig";
import axios from "axios";
import { showErrorMessage, showSuccessMessage } from "../utils/toastUtils";

const useUpdatePassword = () => {
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [password, setPassword] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordShow, setPasswordShow] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenChangePassword = () => {
    setChangePasswordOpen(true);
    // Reset form fields and states
    setPassword({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const handleCloseChangePassword = () => {
    setChangePasswordOpen(false);
  };

  const validatePasswords = () => {
    if (!password?.oldPassword) {
      showErrorMessage("Current password is required");
      return false;
    }
    if (!password?.newPassword) {
      showErrorMessage("New password is required");
      return false;
    }
    if (password?.newPassword.length < 8) {
      showErrorMessage("New password must be at least 8 characters long");
      return false;
    }
    if (password?.newPassword !== password?.confirmPassword) {
      showErrorMessage("New passwords do not match");
      return false;
    }
    if (password?.oldPassword === password?.newPassword) {
      showErrorMessage("New password must be different from current password");
      return false;
    }
    return true;
  };

  const handleChangePassword = async () => {
    if (!validatePasswords()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        API_BASE_URL + "/user/password",
        {
          oldPassword: password.oldPassword,
          newPassword: password.newPassword,
        },
        { withCredentials: true }
      );

      console.log(response?.data);
      showSuccessMessage("Password changed successfully");
      setTimeout(() => {
        handleCloseChangePassword();
      }, 2000);
    } catch (error: any) {
      showErrorMessage(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPassword({ ...password, [name]: value });
  };

  const handleShowPasswordOnChange = (field: "current" | "new" | "confirm") => {
    setPasswordShow((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return {
    password,
    changePasswordOpen,
    isSubmitting,
    passwordShow,
    handleOpenChangePassword,
    handleCloseChangePassword,
    handleChangePassword,
    handlePasswordOnChange,
    handleShowPasswordOnChange,
  };
};

export default useUpdatePassword;
