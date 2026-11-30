
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  addCrop,
  getMyCrops,
  getCropById,
  updateCrop,
  deleteCrop
} from "../controllers/cropController.js";

const router = express.Router();

// All crop routes require authentication
router.use(authMiddleware);

// Add new crop
router.post("/", addCrop);

// Get all crops of logged-in farmer
router.get("/", getMyCrops);

// Get single crop
router.get("/:id", getCropById);

// Update crop
router.put("/:id", updateCrop);

// Delete crop
router.delete("/:id", deleteCrop);

export default router;
