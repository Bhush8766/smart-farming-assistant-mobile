
import express from "express";

import {
  addNearbyMarket,
  getAllNearbyMarkets,
  updateNearbyMarket,
  deleteNearbyMarket
} from "../controllers/nearbyMarketAdminController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin-only middleware
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin permission required."
    });
  }

  next();
};

// All routes require authentication and admin permission
router.use(authMiddleware);
router.use(adminOnly);

// GET all registered markets
router.get("/", getAllNearbyMarkets);

// ADD a new market
router.post("/", addNearbyMarket);

// UPDATE a market
router.put("/:id", updateNearbyMarket);

// DELETE a market
router.delete("/:id", deleteNearbyMarket);

export default router;
