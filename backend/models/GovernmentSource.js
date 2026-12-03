
import mongoose from "mongoose";

const governmentSourceSchema = new mongoose.Schema(
  {
    sourceName: {
      type: String,
      required: true,
      trim: true
    },

    sourceUrl: {
      type: String,
      required: true,
      unique: true
    },

    sourceType: {
      type: String,
      enum: ["Central", "Maharashtra"],
      required: true
    },

    lastCheckedAt: {
      type: Date,
      default: null
    },

    lastContentHash: {
      type: String,
      default: ""
    },

    lastStatusCode: {
      type: Number,
      default: null
    },

    changeDetected: {
      type: Boolean,
      default: false
    },

    verificationStatus: {
      type: String,
      enum: ["Pending", "Verified", "Failed"],
      default: "Pending"
    },

    errorMessage: {
      type: String,
      default: ""
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const GovernmentSource = mongoose.model(
  "GovernmentSource",
  governmentSourceSchema
);

export default GovernmentSource;
