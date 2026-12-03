
import mongoose from "mongoose";

const marketPriceSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true,
      trim: true
    },

    market: {
      type: String,
      required: true,
      trim: true
    },

    district: {
      type: String,
      required: true,
      trim: true
    },

    state: {
      type: String,
      required: true,
      trim: true
    },

    minPrice: {
      type: Number,
      required: true,
      min: 0
    },

    maxPrice: {
      type: Number,
      required: true,
      min: 0
    },

    modalPrice: {
      type: Number,
      required: true,
      min: 0
    },

    unit: {
      type: String,
      default: "Quintal"
    },

    priceDate: {
      type: Date,
      required: true
    },

    source: {
      type: String,
      default: "Manual"
    }
  },
  {
    timestamps: true
  }
);

// Prevent invalid price ranges
marketPriceSchema.pre("validate", function () {
  if (
    this.minPrice > this.maxPrice ||
    this.modalPrice < this.minPrice ||
    this.modalPrice > this.maxPrice
  ) {
    this.invalidate(
      "modalPrice",
      "Modal price must be between minimum and maximum price."
    );
  }
});

marketPriceSchema.index({
  crop: 1,
  state: 1,
  district: 1,
  market: 1,
  priceDate: -1
});

const MarketPrice = mongoose.model(
  "MarketPrice",
  marketPriceSchema
);

export default MarketPrice;
