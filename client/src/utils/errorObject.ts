import toast from "react-hot-toast";

export const showErrorMessage = (error: object) => {
  let errorMsg = "Something went wrong. Please try again later!";
  if (error && error?.message) {
    errorMsg = error?.message;
  }
  toast.error(errorMsg);
};
