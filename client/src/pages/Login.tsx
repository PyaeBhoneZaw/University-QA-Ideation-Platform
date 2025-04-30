import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  InputAdornment,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import backgroundImage from "../assets/images/login_background.jpg";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logoipsum-357.svg";
import theme from "../theme/theme";
import {
  LoginPaper,
  LoginContainer,
  Overlay,
  LoadingOverlay,
  CustomTextField,
  PasswordField,
} from "../styles/customStyles";
import useAuth from "../hooks/useAuth";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    setIsLoading(true);
    try {
      await login(email.trim(), password.trim());
      setIsLoading(false);
      navigate("/");
    } catch (err: any) {
      setIsLoading(false);
      console.log(err);
    }
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <LoginContainer backgroundImage={backgroundImage}>
      {/* Background Overlay */}
      <Overlay />

      <LoginPaper elevation={6}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 2, gap: 2 }}>
          <Box
            display="flex"
            flexDirection={"column"}
            alignItems="center"
            justifyContent="center"
          >
            {/* <img
              src={logo}
              alt="University Logo"
              style={{ marginRight: "8px", height: "40px" }}
            /> */}
            <Typography
              variant="h2"
              color="secondary.light"
              fontWeight="bold"
              gutterBottom
              //bgcolor={"secondary.main"}
              borderRadius={0.5}
              px={2}
              py={1}
            >
              LOGO
            </Typography>
            {/* <Typography variant="body2" color="info.main">
              University of The Bonds
            </Typography> */}
          </Box>
          <Typography
            mt={1}
            variant={isMobile ? "h2" : "h1"}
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
            <CustomTextField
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
            />
          </Box>
          <Box display="flex" flexDirection="column" gap={1}>
            <label
              htmlFor="password"
              style={{
                color: "#000",
                fontFamily: "Roboto,serif",
              }}
            >
              Password
            </label>
            <PasswordField
              size="small"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              color="secondary"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton onClick={handleShowPassword}>
                    {showPassword ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
                </InputAdornment>
              }
            />
          </Box>
          <Box display="flex" flexDirection="column" gap={1}>
            <Button
              variant="contained"
              color="secondary"
              type="submit"
              fullWidth
              sx={{
                padding: 1.2,
                marginTop: ".8rem",
                borderRadius: 2,
              }}
            >
              Login
            </Button>
          </Box>
        </Box>
      </LoginPaper>

      {isLoading && (
        <LoadingOverlay>
          <CircularProgress color="primary" />
        </LoadingOverlay>
      )}
    </LoginContainer>
  );
};

export default Login;
