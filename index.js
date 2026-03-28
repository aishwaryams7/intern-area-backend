// backend/index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const recruiterRoutes = require("./routes/recruiterRoutes");
const profileRoutes = require("./routes/profileRoutes");
const candidateRoutes = require("./routes/candidateRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Serve resumes statically
app.use("/uploads/resumes", express.static(path.join(__dirname, "uploads/resumes")));




// Database connection
mongoose.connect("mongodb://localhost:27017/intern-area")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/recruiters", recruiterRoutes);
app.use("/api/profile", profileRoutes);
const uploadRoutes = require("./routes/upload");
app.use("/api", uploadRoutes);
app.use("/api/candidate", require("./routes/candidateRoutes"));
app.use("/api/pay", paymentRoutes);
// ✅ Start server on port 5002
const PORT = 5002;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
