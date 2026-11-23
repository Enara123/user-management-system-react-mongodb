import "./App.css";
import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { Login } from "./components/Login";
import EmployeeList from "./components/EmployeeList";
import Employee from "./components/Employee";

const theme = createTheme({
  palette: {
    primary: {
      main: "#3D5EDF",
    },
    secondary: {
      main: "#0ea5e9",
    },
    background: {
      default: "#f1f5f9",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  shape: {
    borderRadius: 10,
  },
});

function App() {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem("ums_authenticated") === "true"
  );

  const handleAuthChange = (status, username = "") => {
    setAuthenticated(status);
    if (status) {
      sessionStorage.setItem("ums_authenticated", "true");
      if (username) sessionStorage.setItem("ums_username", username);
    } else {
      sessionStorage.removeItem("ums_authenticated");
      sessionStorage.removeItem("ums_username");
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route
          path="/"
          element={
            authenticated ? (
              <Navigate to="/employee" replace />
            ) : (
              <Login setAuthenticated={handleAuthChange} />
            )
          }
        />
        <Route
          path="/employee"
          element={
            authenticated ? (
              <EmployeeList onLogout={() => handleAuthChange(false)} />
            ) : (
              <Navigate to="/" replace state={{ from: "/employee" }} />
            )
          }
        />
        <Route
          path="/register"
          element={
            authenticated ? (
              <Employee onLogout={() => handleAuthChange(false)} />
            ) : (
              <Navigate to="/" replace state={{ from: "/register" }} />
            )
          }
        />
        <Route
          path="*"
          element={<Navigate to={authenticated ? "/employee" : "/"} replace />}
        />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
