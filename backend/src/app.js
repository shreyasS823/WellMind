const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const authRoutes = require("./routes/authRoutes");
const moodRoutes = require("./routes/moodRoutes");

// We'll add these later as we build them
// const conversationRoutes = require("./routes/conversationRoutes");
// const alertRoutes = require("./routes/alertRoutes");
// const contentRoutes = require("./routes/contentRoutes");
// const behavioralRoutes = require("./routes/behavioralRoutes");
// const institutionRoutes = require("./routes/institutionRoutes");
// const analyticsRoutes = require("./routes/analyticsRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/mood", moodRoutes);

// We'll enable these later
// app.use("/api/conversation", conversationRoutes);
// app.use("/api/alerts", alertRoutes);
// app.use("/api/content", contentRoutes);
// app.use("/api/behavioral", behavioralRoutes);
// app.use("/api/institution", institutionRoutes);
// app.use("/api/analytics", analyticsRoutes);

// Health Check
app.get("/health", (req, res) => {
  res.json({ status: "WellMind API running" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;