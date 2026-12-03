
import FarmTransaction from "../models/FarmTransaction.js";

// Add a new income or expense transaction
export const createTransaction = async (req, res) => {
  try {
    const {
      type,
      category,
      amount,
      description,
      transactionDate,
      crop
    } = req.body;

    if (!type || !category || !amount) {
      return res.status(400).json({
        success: false,
        message: "Type, category and amount are required."
      });
    }

    if (!["income", "expense"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid transaction type."
      });
    }

    const transaction = await FarmTransaction.create({
      user: req.user.id,
      type,
      category,
      amount,
      description,
      transactionDate: transactionDate || Date.now(),
      crop
    });

    res.status(201).json({
      success: true,
      message: "Transaction added successfully.",
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get all transactions of logged-in user
export const getTransactions = async (req, res) => {
  try {
    const transactions = await FarmTransaction.find({
      user: req.user.id
    }).sort({ transactionDate: -1 });

    res.status(200).json({
      success: true,
      total: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete a transaction
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await FarmTransaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get income, expense and profit summary
export const getTransactionSummary = async (req, res) => {
  try {
    const summary = await FarmTransaction.aggregate([
      {
        $match: {
          user: new (await import("mongoose")).default.Types.ObjectId(
            req.user.id
          )
        }
      },
      {
        $group: {
          _id: "$type",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const income =
      summary.find((item) => item._id === "income")?.total || 0;

    const expense =
      summary.find((item) => item._id === "expense")?.total || 0;

    res.status(200).json({
      success: true,
      data: {
        income,
        expense,
        profit: income - expense
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
