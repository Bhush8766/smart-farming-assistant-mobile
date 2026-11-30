
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getProfile,
  updateProfile
} from "../controllers/profileController.js";

const router = express.Router();

// Protect all profile routes
router.use(authMiddleware);

// Get logged-in farmer profile
router.get("/", getProfile);

// Update logged-in farmer profile
router.put("/", updateProfile);

export default router;
