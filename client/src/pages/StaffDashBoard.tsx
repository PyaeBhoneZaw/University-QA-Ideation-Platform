import { Button } from "@mui/material";
import React from "react";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const StaffDashBoard = () => {

  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      await logout();
      navigate("/login");
    } catch (err: any) {
      console.log(err);
    }
  };

  return (
    <div>
      StaffDashBoard
      <Button
        variant="contained"
        color="error"
        onClick={handleLogout}
        sx={{ textTransform: "none", borderRadius: 2 }}
      >
        Logout
      </Button>
    </div>
  );
};

export default StaffDashBoard;
