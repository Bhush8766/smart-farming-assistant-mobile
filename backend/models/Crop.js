
import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    cropName: {
      type: String,
      required: [true, "Crop name is required"],
      trim: true
    },

    cropType: {
      type: String,
      trim: true,
      default: "Other"
    },

    area: {
      type: Number,
      required: [true, "Farm area is required"],
      min: 0
    },

    plantingDate: {
      type: Date,
      required: [true, "Planting date is required"]
    },

    soilType: {
      type: String,
      trim: true,
      default: "Not specified"
    },

    irrigationMethod: {
      type: String,
      trim: true,
      default: "Not specified"
    },

    status: {
      type: String,
      enum: ["Growing", "Harvested", "Planned"],
      default: "Growing"
    },

    expectedHarvestDate: {
      type: Date,
      default: null
    },

    notes: {
      type: String,
      default: "",
      trim: true
    }
  },
  {
    timestamps: true
  }
);

// Index for faster farmer-specific crop queries
cropSchema.index({ user: 1, createdAt: -1 });

const Crop = mongoose.model("Crop", cropSchema);

export default Crop;
