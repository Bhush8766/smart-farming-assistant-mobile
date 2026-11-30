
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import uploadCropImage from "../middleware/uploadMiddleware.js";

import {
  detectDisease
} from "../controllers/diseaseController.js";

const router = express.Router();

// Require farmer login
router.use(authMiddleware);

// Upload and analyze crop image
router.post(
  "/detect-disease",
  uploadCropImage,
  detectDisease
);

export default router;
