
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createTransaction,
  getTransactions,
  deleteTransaction,
  getTransactionSummary
} from "../controllers/farmTransactionController.js";

const router = express.Router();

// All transaction routes require authentication
router.use(authMiddleware);

// Add new transaction
router.post("/", createTransaction);

// Get all transactions
router.get("/", getTransactions);

// Get income, expense and profit summary
router.get("/summary", getTransactionSummary);

// Delete transaction
router.delete("/:id", deleteTransaction);

export default router;
