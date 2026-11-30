
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getCurrentWeather
} from "../controllers/weatherController.js";

const router = express.Router();

// Require farmer login
router.use(authMiddleware);

// Get current weather by city
router.get("/current", getCurrentWeather);

export default router;
 