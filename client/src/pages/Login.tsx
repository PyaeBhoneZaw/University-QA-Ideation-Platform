import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, UserRole } from "../types/user";

type LoginProps = {
  setUser: (user: User) => void;
};

const Login = ({ setUser }: LoginProps) => {
  const navigate = useNavigate();

  // const role:UserRole = 'admin';
  // const role:UserRole = 'manager';
  // const role:UserRole = 'coordinator';
  const role: UserRole = "staff";

  useEffect(() => {
    const loggedInUser: User = {
      id: "123",
      fullname: "Aung Aung",
      role,
      email: "admin@email.com",
      phone: "12345678",
      department: "IT",
    };

    localStorage.setItem("user", JSON.stringify(loggedInUser));
    setUser(loggedInUser);

    navigate("/");
  }, [setUser, navigate]);

  return <div>Login</div>;
};

export default Login;
