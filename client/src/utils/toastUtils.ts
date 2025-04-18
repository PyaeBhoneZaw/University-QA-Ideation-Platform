import toast from "react-hot-toast";

export const showErrorMessage = (error: any) => {
  if (typeof error === "string") {
    return toast.error(error, {
      icon: "❌",
      position: "bottom-right",
      duration: 3000,
    });
  }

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
    position: "bottom-right",
    duration: 3000,
  });
};

export const showSuccessMessage = (message: string) => {
  toast.success(message, {
    icon: "👏",
    position: "bottom-right",
    duration: 3000,
  });
};
