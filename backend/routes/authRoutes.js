
import express from "express";

import {
  registerUser,
  loginUser,
  updateProfile
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Farmer Registration
router.post("/register", registerUser);

// Farmer Login
router.post("/login", loginUser);

// Update Logged-in Farmer Profile
router.put("/profile", authMiddleware, updateProfile);

export default router;
