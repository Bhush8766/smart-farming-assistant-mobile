
import mongoose from "mongoose";

const governmentSchemeSchema = new mongoose.Schema(
  {
    schemeName: {
      type: String,
      required: true,
      trim: true
    },

    shortDescription: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    category: {
      type: String,
      enum: [
        "Financial Assistance",
        "Crop Insurance",
        "Farm Mechanization",
        "Irrigation",
        "Horticulture",
        "Seeds and Fertilizers",
        "Other"
      ],
      default: "Other"
    },

    level: {
      type: String,
      enum: ["Central", "Maharashtra", "Other State"],
      default: "Central"
    },

    state: {
      type: String,
      default: "All India"
    },

    department: {
      type: String,
      default: "Agriculture Department"
    },

    benefits: {
      type: [String],
      default: []
    },

    eligibility: {
      type: [String],
      default: []
    },

    requiredDocuments: {
      type: [String],
      default: []
    },

    applicationSteps: {
      type: [String],
      default: []
    },

    officialUrl: {
      type: String,
      required: true
    },

    sourceUrl: {
      type: String,
      default: ""
    },

    helpline: {
      type: String,
      default: ""
    },

    lastVerifiedAt: {
      type: Date,
      default: null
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

governmentSchemeSchema.index({
  schemeName: 1,
  state: 1
});

governmentSchemeSchema.index({
  category: 1,
  isActive: 1
});

const GovernmentScheme = mongoose.model(
  "GovernmentScheme",
  governmentSchemeSchema
);

export default GovernmentScheme;
