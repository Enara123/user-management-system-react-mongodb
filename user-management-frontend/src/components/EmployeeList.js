import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Grid,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API_BASE_URL from "../config/api";
import UpdateEmployee from "./UpdateEmployee";

export default function EmployeeList({ onLogout }) {
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [records, setRecords] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const navigate = useNavigate();

  const currentUser = sessionStorage.getItem("ums_username") || "Admin";

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/getAllUser`);
      setRecords(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch users:", err);
      toast.error("Failed to load employee records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const deleteUser = async (userId, username) => {
    if (!window.confirm(`Are you sure you want to delete "${username}"?`)) {
      return;
    }
    try {
      await axios.delete(`${API_BASE_URL}/deleteUser/${userId}`);
      setRecords((prev) => prev.filter((record) => record.userId !== userId));
      toast.success(`User "${username}" deleted.`);
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Failed to delete user.");
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return records;
    return records.filter((row) =>
      [row.name, row.email, row.username, row.address, row.telephone]
        .filter(Boolean)
        .some((val) => val.toLowerCase().includes(q))
    );
  }, [records, searchQuery]);

  const paginatedRecords = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredRecords.slice(start, start + rowsPerPage);
  }, [filteredRecords, page, rowsPerPage]);

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/");
  };

  return (
    <Box sx={{ bgcolor: "#f1f5f9", minHeight: "100vh" }}>
      {/* Top Navigation Bar */}
      <AppBar position="static" elevation={0} sx={{ bgcolor: "#0f172a" }}>
        <Toolbar sx={{ maxWidth: 1280, width: "100%", mx: "auto" }}>
          <Typography variant="h6" fontWeight={800} sx={{ flexGrow: 1, letterSpacing: -0.3 }}>
            UMS Directory
          </Typography>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Chip
              label={`Signed in: ${currentUser}`}
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.1)",
                color: "#e2e8f0",
                fontWeight: 600,
              }}
            />
            <Button
              variant="contained"
              size="small"
              startIcon={<PersonAddAlt1Icon />}
              onClick={() => navigate("/register")}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                bgcolor: "#3D5EDF",
                "&:hover": { bgcolor: "#2c4bc4" },
              }}
            >
              Add User
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: "#e2e8f0",
                borderColor: "rgba(255,255,255,0.28)",
                "&:hover": { borderColor: "#ffffff", bgcolor: "rgba(255,255,255,0.08)" },
              }}
            >
              Log Out
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header & KPI Cards */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight={800} color="#0f172a" gutterBottom>
            Registered Employees
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage organization user profiles stored in MongoDB via the Spring Boot 3 REST API.
          </Typography>
        </Box>

        <Grid container spacing={2.5} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#eef2ff", color: "#3D5EDF" }}>
                  <PeopleAltOutlinedIcon />
                </Box>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    TOTAL USERS
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#0f172a">
                    {records.length}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#ecfdf5", color: "#059669" }}>
                  <VerifiedUserOutlinedIcon />
                </Box>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    SHOWING RESULTS
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="#0f172a">
                    {filteredRecords.length}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ p: 1.5, borderRadius: 2.5, bgcolor: "#f0f9ff", color: "#0284c7" }}>
                  <StorageOutlinedIcon />
                </Box>
                <Box>
                  <Typography variant="caption" fontWeight={700} color="text.secondary">
                    DATA STORE
                  </Typography>
                  <Typography variant="h6" fontWeight={800} color="#0f172a">
                    MongoDB + Spring
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Search & Table Card */}
        <Paper elevation={2} sx={{ borderRadius: 3, overflow: "hidden" }}>
          <Box
            sx={{
              p: 2.5,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
              borderBottom: "1px solid #e2e8f0",
            }}
          >
            <TextField
              size="small"
              placeholder="Search by name, email, username, or address..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(0);
              }}
              sx={{ width: { xs: "100%", sm: 380 } }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              variant="contained"
              startIcon={<PersonAddAlt1Icon />}
              onClick={() => navigate("/register")}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 2,
              }}
            >
              Register New User
            </Button>
          </Box>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#f8fafc" }}>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem", textTransform: "uppercase" }}>
                    Employee
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem", textTransform: "uppercase" }}>
                    Email
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem", textTransform: "uppercase" }}>
                    Telephone
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem", textTransform: "uppercase" }}>
                    Address
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700, color: "#475569", fontSize: "0.78rem", textTransform: "uppercase" }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <CircularProgress size={32} />
                    </TableCell>
                  </TableRow>
                ) : paginatedRecords.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography variant="body1" fontWeight={600} color="text.secondary">
                        No matching employee records found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRecords.map((row) => (
                    <TableRow
                      key={row.userId || row.username}
                      hover
                      sx={{ "&:last-child td": { borderBottom: 0 } }}
                    >
                      <TableCell>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar
                            sx={{
                              width: 36,
                              height: 36,
                              bgcolor: "#eef2ff",
                              color: "#3D5EDF",
                              fontSize: "0.85rem",
                              fontWeight: 700,
                            }}
                          >
                            {(row.name || "?").charAt(0).toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight={700} color="#0f172a">
                              {row.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              @{row.username}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell>{row.email}</TableCell>
                      <TableCell sx={{ fontFamily: "monospace" }}>{row.telephone}</TableCell>
                      <TableCell>{row.address}</TableCell>
                      <TableCell align="right">
                        <Tooltip title="Edit User">
                          <IconButton
                            size="small"
                            color="primary"
                            aria-label={`edit-${row.username}`}
                            onClick={() => setSelectedUserId(row.userId)}
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete User">
                          <IconButton
                            size="small"
                            color="error"
                            aria-label={`delete-${row.username}`}
                            onClick={() => deleteUser(row.userId, row.username)}
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            component="div"
            count={filteredRecords.length}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            rowsPerPageOptions={[5, 10, 25]}
          />
        </Paper>
      </Container>

      {selectedUserId && (
        <UpdateEmployee
          userId={selectedUserId}
          open={Boolean(selectedUserId)}
          onClose={() => setSelectedUserId(null)}
          onUpdated={() => {
            setSelectedUserId(null);
            fetchUsers();
            toast.success("Employee profile updated.");
          }}
        />
      )}

      <ToastContainer position="top-right" autoClose={3000} />
    </Box>
  );
}
