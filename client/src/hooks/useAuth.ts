import { User } from "../types/user";
import { useAuthStore, Session } from "../stores/useAuthStore";
import { API_BASE_URL } from "../utils/apiConfig";
import { showErrorMessage } from "../utils/toastUtils";

const useAuth = () => {
  const { login: storeLogin, logout: storeLogout } = useAuthStore();

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Error Response:", errorData);

        throw new Error(errorData.message || "Something went wrong");
      }

      const data = await response.json();
      console.log("Login Response:", data);

      const loginUser: User = data.result.user;
      const token: string = data.result.token;
      const session: Session = data.result.session;

      storeLogin(loginUser, token, session);

      return true;
    } catch (error: any) {
      showErrorMessage(error);
      console.error(error);
      return false;
    }
  };

  const logout = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error("Logout Fail");
      }
      const data = await response.json();
      console.log("Log out successful", data);

      storeLogout();

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const authme = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }
      const data = await response.json();
      console.log("Authme Response:", data);
      return data;
    } catch (error) {
      console.error(error);
    }
  };

  return { login, logout, authme };
};

export default useAuth;
