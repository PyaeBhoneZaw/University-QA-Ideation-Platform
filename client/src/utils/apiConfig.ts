import { useAuthStore } from "../stores/useAuthStore";

export const API_BASE_URL =
  import.meta.env.VITE_BASE_API_URL ?? "http://localhost:3000";

export const getAuthHeaders = () => {
  const token = useAuthStore.getState().session?.token;
  console.log("TOKEN", token);
  return {
    "Content-Type": "application/json",
  };
};
