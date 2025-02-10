import { useState } from "react";
import { ThemeProvider } from "@mui/material";
import "./App.css";
import theme from "./theme/theme";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <h1>Hello World</h1>
    </ThemeProvider>
  );
}

export default App;
