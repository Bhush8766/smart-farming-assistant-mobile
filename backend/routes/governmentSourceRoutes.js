
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getGovernmentSources,
  getPendingGovernmentUpdates
} from "../controllers/governmentSourceController.js";

import {
  verifyGovernmentSource
} from "../controllers/governmentSourceVerificationController.js";

const router = express.Router();

// Admin authorization
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin privileges required."
    });
  }

  next();
};

router.use(authMiddleware);
router.use(adminOnly);

// Get all monitored sources
router.get("/", getGovernmentSources);

// Get pending source changes
router.get("/pending", getPendingGovernmentUpdates);

// Mark a source change as reviewed
router.patch("/:id/verify", verifyGovernmentSource);

export default router;
