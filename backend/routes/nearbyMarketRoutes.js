
import express from "express";

import { getNearbyMarkets } from "../controllers/nearbyMarketController.js";

import {
  getAllNearbyMarkets
} from "../controllers/nearbyMarketAdminController.js";

const router = express.Router();

// Public: Find nearby markets using GPS
router.get("/", getNearbyMarkets);

// Public: View registered market locations
router.get("/all", getAllNearbyMarkets);

export default router;
