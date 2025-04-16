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
    setPassword((prev) => {
      return { ...prev, oldPassword: "", newPassword: "", confirmPassword: "" };
    });
  };

  const handleCloseChangePassword = () => {
    setPassword({ oldPassword: "", newPassword: "", confirmPassword: "" });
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

  const handleChangePassword = async (onSuccess?: () => void) => {
    if (!validatePasswords()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        API_BASE_URL + "/auth/update-password",
        {
          oldPassword: password.oldPassword.toString().trim(),
          newPassword: password.newPassword.toString().trim(),
          confirmPassword: password.confirmPassword.toString().trim(),
        },
        { withCredentials: true }
      );

      console.log(response?.data);
      showSuccessMessage("Password changed successfully");
      setTimeout(() => {
        if (onSuccess) {
          resetPassword();
          onSuccess();
        }
      }, 0);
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

  const resetPassword = () => {
    setPassword({ oldPassword: "", newPassword: "", confirmPassword: "" });
  };

  React.useEffect(() => {
    resetPassword();
  }, [changePasswordOpen]);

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
