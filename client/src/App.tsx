import React from "react";
import { ThemeProvider } from "@emotion/react";
import theme from "./theme/theme";
import "./App.css";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <h3>Hello World!!!</h3>
    </ThemeProvider>
  );
}

export default App;
