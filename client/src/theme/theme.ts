import { createTheme, ThemeOptions } from "@mui/material/styles";

const theme: ThemeOptions = createTheme({
  palette: {
    primary: {
      main: "#222",
    },
    secondary: {
      main: "#ccc",
    },
    background: {
      default: "#FFF6E5",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#FFF",
      secondary: "#222",
    },
    error: {
      main: "#FF6F61",
    },
    warning: {
      main: "#F4A261",
    },
    success: {
      main: "#2A9D8F",
    },
    info: {
      main: "#457B9D",
    },
    common: {
      black: "#222",
      white: "#fff",
    },
  },
  typography: {
    fontFamily: ["sans-serif"].join(","),
    h1: {
      fontSize: "3rem",
      fontWeight: 700,
    },
    h2: {
      fontSize: "2.4rem",
      fontWeight: 700,
    },
    h3: {
      fontSize: "2rem",
      fontWeight: 700,
    },
    button: {
      textTransform: "none",
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 960,
      lg: 1280,
      xl: 1920,
    },
  },
});

export default theme;
