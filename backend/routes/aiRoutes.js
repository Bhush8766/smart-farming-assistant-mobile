
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  chatWithAI
} from "../controllers/aiController.js";

const router = express.Router();

// Protect AI routes
router.use(authMiddleware);

// AI farming assistant chat
router.post("/chat", chatWithAI);

export default router;
