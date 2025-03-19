import { createTheme, ThemeOptions } from "@mui/material/styles";

const theme: ThemeOptions = createTheme({
  palette: {
    primary: {
      main: "#FFD59A",
      light: "#FFF2D7",
    },
    secondary: {
      main: "#49454F",
      light: "#C4C4C4",
    },
    background: {
      default: "#FFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#49454F",
      secondary: "#FFF",
    },
    error: {
      main: "#D9534F",
    },
    warning: {
      main: "#F4A261",
    },
    success: {
      main: "#6A9E6F",
    },
    info: {
      main: "#4A6FA5",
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
