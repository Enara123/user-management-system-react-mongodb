import React, { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import API_BASE_URL from "../config/api";

export default function Employee({ onLogout }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const phoneRegex = /^\d{10}$/;
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

    if (!name.trim() || !telephone.trim() || !email.trim() || !address.trim() || !username.trim() || !password) {
      toast.warning("All fields are required.");
      return false;
    }
    if (!phoneRegex.test(telephone.trim())) {
      toast.warning("Telephone must be 10 digits (e.g., 0771234567).");
      return false;
    }
    if (!emailRegex.test(email.trim())) {
      toast.warning("Please enter a valid email address.");
      return false;
    }
    if (password !== confirmPassword) {
      toast.warning("Passwords do not match.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const checkRes = await axios.get(`${API_BASE_URL}/getUser`, {
        params: { username: username.trim() },
      });
      if (checkRes.data) {
        toast.warning("Username is already taken.");
        setSubmitting(false);
        return;
      }

      const newUser = {
        name: name.trim(),
        telephone: telephone.trim(),
        email: email.trim(),
        address: address.trim(),
        username: username.trim(),
        password,
      };
      const registerRes = await axios.post(`${API_BASE_URL}/addUser`, newUser);

      if (registerRes.data) {
        toast.success("User registered successfully!");
        setTimeout(() => navigate("/employee"), 600);
      } else {
        toast.error("Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      toast.error("Could not connect to server.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "100vh" }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#0f172a" }}>
        <Toolbar sx={{ maxWidth: 1280, width: "100%", mx: "auto" }}>
          <Typography variant="h6" fontWeight={800} sx={{ flexGrow: 1 }}>
            UMS Directory
          </Typography>
          <Stack direction="row" spacing={1.5}>
            <Button
              size="small"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/employee")}
              sx={{ color: "#e2e8f0", textTransform: "none", fontWeight: 600 }}
            >
              Back to Directory
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<LogoutIcon />}
              onClick={() => {
                if (onLogout) onLogout();
                navigate("/");
              }}
              sx={{
                color: "#e2e8f0",
                borderColor: "rgba(255,255,255,0.28)",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Log Out
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 5 }}>
        <Paper
          elevation={3}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            borderTop: "4px solid #3D5EDF",
          }}
        >
          <Typography variant="h5" fontWeight={800} color="#0f172a" gutterBottom>
            Add New Employee
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5 }}>
            Create a new user account in MongoDB with unique username validation.
          </Typography>

          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  id="reg-name"
                  label="Full Name"
                  fullWidth
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  id="reg-telephone"
                  label="Telephone (10 digits)"
                  placeholder="0771234567"
                  fullWidth
                  required
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  id="reg-email"
                  label="Email Address"
                  type="email"
                  fullWidth
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  id="reg-username"
                  label="Username"
                  fullWidth
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  id="reg-address"
                  label="Residential Address"
                  fullWidth
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  id="reg-password"
                  label="Password"
                  type="password"
                  fullWidth
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  id="reg-confirm-password"
                  label="Confirm Password"
                  type="password"
                  fullWidth
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </Grid>
            </Grid>

            <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 4 }}>
              <Button
                variant="outlined"
                onClick={() => navigate("/employee")}
                sx={{ textTransform: "none", fontWeight: 700, borderRadius: 2, px: 3 }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<PersonAddAlt1Icon />}
                disabled={submitting}
                sx={{
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                  px: 3.5,
                  bgcolor: "#3D5EDF",
                  "&:hover": { bgcolor: "#2c4bc4" },
                }}
              >
                {submitting ? "Saving..." : "Register User"}
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>

      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
}
