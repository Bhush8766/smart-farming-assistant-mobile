
import express from "express";

import {
  getMarketPrices,
  getMarketPriceById,
  addMarketPrice,
  updateMarketPrice,
  deleteMarketPrice
} from "../controllers/marketController.js";

import {
  syncMarketPrices
} from "../controllers/marketSyncController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin permission check
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin permission required."
    });
  }

  next();
};

// Public routes
router.get("/", getMarketPrices);
router.get("/:id", getMarketPriceById);

// Admin routes
router.post(
  "/sync",
  authMiddleware,
  adminOnly,
  syncMarketPrices
);

router.post(
  "/",
  authMiddleware,
  adminOnly,
  addMarketPrice
);

router.put(
  "/:id",
  authMiddleware,
  adminOnly,
  updateMarketPrice
);

router.delete(
  "/:id",
  authMiddleware,
  adminOnly,
  deleteMarketPrice
);

export default router;
