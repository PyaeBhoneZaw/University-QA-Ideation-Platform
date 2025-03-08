import toast from "react-hot-toast";

export const showErrorMessage = (error: object) => {
  let errorMsg = "Something went wrong. Please try again later!";
  if (error && error?.response?.data?.message) {
    errorMsg = error?.response?.data?.message;
  } else {
    if (error && error.message) {
      errorMsg = error.message;
    }
  }
  toast.error(errorMsg, {
    icon: "❌",
  });
};

export const showSuccessMessage = (message: string) => {
  toast.success(message, {
    icon: "👏",
  });
};
