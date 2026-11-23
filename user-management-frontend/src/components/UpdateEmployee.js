import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import API_BASE_URL from "../config/api";

export default function UpdateEmployee({ userId, open, onClose, onUpdated }) {
  const [name, setName] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    axios
      .get(`${API_BASE_URL}/getUser`, { params: { userId } })
      .then((res) => {
        if (active && res.data) {
          setName(res.data.name || "");
          setTelephone(res.data.telephone || "");
          setEmail(res.data.email || "");
          setAddress(res.data.address || "");
          setUsername(res.data.username || "");
          setPassword(res.data.password || "");
        }
      })
      .catch((err) => console.error("Failed to fetch user:", err));

    return () => {
      active = false;
    };
  }, [userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`${API_BASE_URL}/updateUser`, {
        userId,
        name: name.trim(),
        telephone: telephone.trim(),
        email: email.trim(),
        address: address.trim(),
        username: username.trim(),
        password,
      });
      if (onUpdated) onUpdated();
    } catch (err) {
      console.error("Failed to update user:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={Boolean(open)}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" fontWeight={800} color="#0f172a">
          Edit Employee Profile
        </Typography>
        <Typography variant="caption" color="text.secondary">
          User ID: {userId}
        </Typography>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent dividers>
          <Grid container spacing={2} sx={{ pt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                id="edit-name"
                label="Full Name"
                fullWidth
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                id="edit-username"
                label="Username"
                fullWidth
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                id="edit-email"
                label="Email"
                type="email"
                fullWidth
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                id="edit-telephone"
                label="Telephone"
                fullWidth
                required
                value={telephone}
                onChange={(e) => setTelephone(e.target.value)}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                id="edit-address"
                label="Address"
                fullWidth
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={onClose}
            sx={{ textTransform: "none", fontWeight: 600 }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={saving}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2,
              px: 3,
              bgcolor: "#3D5EDF",
              "&:hover": { bgcolor: "#2c4bc4" },
            }}
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
