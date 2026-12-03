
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
import marketRoutes from "./routes/marketRoutes.js";
import nearbyMarketRoutes from "./routes/nearbyMarketRoutes.js";
import nearbyMarketAdminRoutes from "./routes/nearbyMarketAdminRoutes.js";
import farmTransactionRoutes from "./routes/farmTransactionRoutes.js";
import governmentSchemeRoutes from "./routes/governmentSchemeRoutes.js";
import governmentSourceRoutes from "./routes/governmentSourceRoutes.js";

// Import services
import { startMandiScheduler } from "./services/mandiScheduler.js";
import { seedNearbyMarkets } from "./services/seedNearbyMarkets.js";
import { seedGovernmentSchemes } from "./services/seedGovernmentSchemes.js";
import { startGovernmentSchemeScheduler } from "./services/governmentSchemeScheduler.js";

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
app.use("/api/auth/profile", profileRoutes);
app.use("/api/crops", cropRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/ai", diseaseRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/market", marketRoutes);

app.use("/api/nearby-markets", nearbyMarketRoutes);
app.use("/api/nearby-market-admin", nearbyMarketAdminRoutes);

// Farm Income & Expense Tracker
app.use("/api/farm-transactions", farmTransactionRoutes);

// Government Schemes & Subsidies
app.use("/api/government-schemes", governmentSchemeRoutes);

// Government Source Monitoring (Admin)
app.use("/api/government-sources", governmentSourceRoutes);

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

    await seedNearbyMarkets();
    await seedGovernmentSchemes();

    app.listen(PORT, "0.0.0.0", () => {
      console.log("----------------------------------");
      console.log("Smart Farming Assistant Backend");
      console.log(`Server running on port ${PORT}`);
      console.log(`Local API: http://localhost:${PORT}/api`);
      console.log(`Market API: http://localhost:${PORT}/api/market`);

      console.log(
        `Nearby Markets API: http://localhost:${PORT}/api/nearby-markets`
      );

      console.log(
        `Admin Market API: http://localhost:${PORT}/api/nearby-market-admin`
      );

      console.log(
        `Farm Transactions API: http://localhost:${PORT}/api/farm-transactions`
      );

      console.log(
        `Government Schemes API: http://localhost:${PORT}/api/government-schemes`
      );

      console.log(
        `Government Sources API: http://localhost:${PORT}/api/government-sources`
      );

      console.log("----------------------------------");

      startMandiScheduler();
      startGovernmentSchemeScheduler();
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
