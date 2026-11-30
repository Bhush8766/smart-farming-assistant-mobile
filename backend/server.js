
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";

// Import routes
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import cropRoutes from "./routes/cropRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import diseaseRoutes from "./routes/diseaseRoutes.js";
import weatherRoutes from "./routes/weatherRoutes.js";

// Load environment variables
dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==================================
// MIDDLEWARE
// ==================================

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ==================================
// HEALTH CHECK
// ==================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Farming Assistant API is running"
  });
});

app.get("/api", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Farming Assistant API",
    version: "1.0.0"
  });
});

// ==================================
// API ROUTES
// ==================================

app.use("/api/auth", authRoutes);

// Profile routes
app.use("/api/auth/profile", profileRoutes);

// Crop routes
app.use("/api/crops", cropRoutes);

// AI assistant chat
app.use("/api/ai", aiRoutes);

// AI disease detection
app.use("/api/ai", diseaseRoutes);

// Weather routes
app.use("/api/weather", weatherRoutes);

// ==================================
// NOT FOUND HANDLER
// ==================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

// ==================================
// ERROR HANDLER
// ==================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal server error"
  });
});

// ==================================
// START SERVER
// ==================================

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log("----------------------------------");
      console.log("Smart Farming Assistant Backend");
      console.log(`Server running on port ${PORT}`);
      console.log(`Local API: http://localhost:${PORT}/api`);
      console.log("----------------------------------");
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
