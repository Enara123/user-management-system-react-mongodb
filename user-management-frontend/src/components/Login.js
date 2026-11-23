import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API_BASE_URL from "../config/api";

export const Login = ({ setAuthenticated }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    if (!username.trim() || !password) {
      toast.warning("Please enter both Username and Password.");
      return false;
    }
    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        username: username.trim(),
        password,
      });

      if (res.data) {
        setAuthenticated(true, res.data.username || username.trim());
        navigate("/employee");
      } else {
        toast.error("Invalid username or password.");
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Grid container sx={{ minHeight: "100vh" }}>
      {/* Left Hero Brand Panel */}
      <Grid
        item
        xs={12}
        md={7}
        sx={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 52%, #1d4ed8 100%)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          px: { xs: 4, sm: 8, md: 10 },
          py: 6,
        }}
      >
        <Box sx={{ maxWidth: 540 }}>
          <Chip
            label="React 18 · Spring Boot 3 · MongoDB"
            sx={{
              mb: 3,
              bgcolor: "rgba(56, 189, 248, 0.16)",
              color: "#7dd3fc",
              fontWeight: 700,
              border: "1px solid rgba(56, 189, 248, 0.35)",
            }}
          />
          <Typography
            variant="h3"
            fontWeight={800}
            sx={{ mb: 2, letterSpacing: -0.5, lineHeight: 1.15 }}
          >
            User Management System
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#cbd5e1", mb: 5, lineHeight: 1.7, fontSize: "1.05rem" }}
          >
            A full-stack employee directory and account administration portal backed by a
            Spring Boot 3 REST microservice and MongoDB document persistence.
          </Typography>

          <Stack spacing={2.5}>
            {[
              {
                icon: <GroupsOutlinedIcon sx={{ color: "#38bdf8" }} />,
                title: "Centralized Employee Directory",
                desc: "Search, paginate, register, edit, and remove employee accounts in real time.",
              },
              {
                icon: <ShieldOutlinedIcon sx={{ color: "#34d399" }} />,
                title: "Spring Boot 3 REST Microservice",
                desc: "Clean layered architecture with CORS filtering, health checks, and MongoRepository.",
              },
              {
                icon: <StorageOutlinedIcon sx={{ color: "#a78bfa" }} />,
                title: "MongoDB Persistence",
                desc: "Schema-flexible document storage with fast indexed username lookups.",
              },
            ].map((item) => (
              <Stack direction="row" spacing={2} alignItems="flex-start" key={item.title}>
                <Box
                  sx={{
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                    display: "flex",
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>
      </Grid>

      {/* Right Sign-In Card */}
      <Grid
        item
        xs={12}
        md={5}
        sx={{
          bgcolor: "#f8fafc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 3, sm: 6 },
        }}
      >
        <Paper
          elevation={4}
          sx={{
            p: { xs: 3.5, sm: 5 },
            width: "100%",
            maxWidth: 420,
            borderRadius: 3,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2.5,
              bgcolor: "#eef2ff",
              color: "#3D5EDF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2.5,
            }}
          >
            <LockOutlinedIcon />
          </Box>

          <Typography variant="h5" fontWeight={800} color="#0f172a" gutterBottom>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
            Sign in with your administrator credentials to manage the directory.
          </Typography>

          <Box component="form" onSubmit={handleLogin} noValidate>
            <Stack spacing={2.5}>
              <TextField
                id="login-username"
                label="Username"
                variant="outlined"
                fullWidth
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon color="action" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                id="login-password"
                label="Password"
                variant="outlined"
                fullWidth
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  py: 1.35,
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "1rem",
                  borderRadius: 2,
                  boxShadow: "0 8px 20px rgba(61, 94, 223, 0.28)",
                }}
              >
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Grid>

      <ToastContainer position="top-right" autoClose={3000} />
    </Grid>
  );
};
