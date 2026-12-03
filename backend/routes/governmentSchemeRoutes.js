
import express from "express";

import {
  getGovernmentSchemes,
  getGovernmentSchemeById
} from "../controllers/governmentSchemeController.js";

const router = express.Router();

// GET all schemes with optional search and filters
router.get("/", getGovernmentSchemes);

// GET individual scheme details
router.get("/:id", getGovernmentSchemeById);

export default router;
