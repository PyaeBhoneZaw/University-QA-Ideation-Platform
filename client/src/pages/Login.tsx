import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import backgroundImage from "../assets/images/login_background.jpg";
import { useNavigate } from "react-router-dom";
import { User, UserRole } from "../types/user";
import logo from "../assets/logoipsum-357.svg";
import theme from "../theme/theme";
import { LoginPaper } from "../styles/customStyles";

type LoginProps = {
  setUser: (user: User) => void;
};

const Login: React.FC<LoginProps> = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const role: UserRole = "admin";
  //const role: UserRole = "manager";
  // const role:UserRole = 'coordinator';
  // const role: UserRole = 'staff';

  // this is dummy user
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const loggedInUser: User = {
      id: '123',
      fullname: 'Aung Aung',
      role,
      email: 'admin@email.com',
      phone: '12345678',
      department: 'IT',
    };

    localStorage.setItem('user', JSON.stringify(loggedInUser));

    setUser(loggedInUser);

    navigate('/');
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative", // Ensure relative positioning for overlay
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background Overlay */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
        }}
      />

      <LoginPaper elevation={6}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 2, gap: 2 }}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="flex-start"
            mb={2}
          >
            <img
              src={logo}
              alt="University Logo"
              style={{ marginRight: "8px", height: "40px" }}
            />
            <Typography variant="subtitle1" color="black">
              University of Smith
            </Typography>
          </Box>
          <Typography
            mt={1}
            variant="h1"
            color="black"
            textAlign="center"
            fontFamily={theme?.typography?.fontFamily[1]}
          >
            Login to Continue
          </Typography>
        </Box>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          display="flex"
          flexDirection="column"
          gap={3}
          mt={2}
          width="100%"
        >
          <Box display="flex" flexDirection="column" gap={1}>
            <label
              htmlFor="email"
              style={{
                color: "#000",
                fontFamily: "Roboto,serif",
              }}
            >
              Email
            </label>
            <TextField
              size="small"
              id="email"
              hiddenLabel
              type="email"
              variant="outlined"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              color="secondary"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 20,
                  padding: ".25rem 0",
                },
              }}
            />
          </Box>
          <Box display="flex" flexDirection="column" gap={1}>
            <label
              htmlFor="email"
              style={{
                color: "#000",
                fontFamily: "Roboto,serif",
              }}
            >
              Password
            </label>
            <TextField
              size="small"
              hiddenLabel
              type="password"
              variant="outlined"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              color="secondary"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 20,
                  padding: ".25rem 0",
                },
              }}
            />
          </Box>
          <Box display="flex" flexDirection="column" gap={1}>
            <FormControlLabel
              control={
                <Checkbox
                  sx={{
                    color: "secondary.main",
                  }}
                  color="secondary"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
              }
              label={
                <Typography color="black" fontWeight={400}>
                  Remember Me
                </Typography>
              }
            />
            <Button
              variant="contained"
              color="secondary"
              type="submit"
              fullWidth
              sx={{ borderRadius: 20 }}
            >
              Login
            </Button>
          </Box>
        </Box>
      </LoginPaper>
    </Box>
  );
};

export default Login;
