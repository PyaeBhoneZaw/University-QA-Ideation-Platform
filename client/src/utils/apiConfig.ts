export const API_BASE_URL =
  process.env.REACT_APP_BASE_API_URL ?? "http://localhost:3000";

export const getAuthHeaders = () => {
  const token = localStorage.getItem("access_token");

  return {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
};
