
import mongoose from "mongoose";

const farmTransactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    transactionDate: {
      type: Date,
      required: true,
      default: Date.now
    },
    crop: {
      type: String,
      trim: true,
      default: ""
    }
  },
  { timestamps: true }
);

farmTransactionSchema.index({
  user: 1,
  transactionDate: -1
});

const FarmTransaction = mongoose.model(
  "FarmTransaction",
  farmTransactionSchema
);

export default FarmTransaction;
