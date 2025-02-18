import { useState, useEffect } from "react";

import { User } from "../types/user";
import { useAuthStore, Session } from "../stores/useAuthStore";
import { API_BASE_URL } from "../utils/apiConfig";
import { showErrorMessage } from "../utils/errorObject";

const useAuth = () => {
  const { login: storeLogin, logout: storeLogout } = useAuthStore(); // Zustand store
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // API Login functions
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Email or Password mismatch");
      }
      const data = await response.json();
      console.log("Response:", data);

      const loginUser = data.result.user;
      setUser(loginUser);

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

      setUser(null);
      setToken(null);
      if (user?.id) {
        removeUser(user.id);
      }
      localStorage.removeItem("token");

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  return { user, token, login, logout };
};

export default useAuth;
