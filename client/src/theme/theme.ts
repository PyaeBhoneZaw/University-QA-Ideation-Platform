import { createTheme, ThemeOptions } from "@mui/material/styles";

const theme: ThemeOptions = createTheme({
  palette: {
    primary: {
      main: "#FFE3C7",
    },
    secondary: {
      main: "#49454F",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#49454F",
      secondary: "#FFE3C7",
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
      black: "#000",
      white: "#fff",
    },
  },
  typography: {
    fontFamily: ["Roboto", "DM Serif Display", "sans-serif"].join(","),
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
