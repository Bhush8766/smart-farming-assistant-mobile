
import GovernmentSource from "../models/GovernmentSource.js";

// ==================================
// GET ALL MONITORED GOVERNMENT SOURCES
// ==================================

export const getGovernmentSources = async (req, res) => {
  try {
    const sources = await GovernmentSource.find()
      .sort({ sourceName: 1 })
      .select(
        "sourceName sourceUrl sourceType lastCheckedAt lastStatusCode changeDetected verificationStatus errorMessage isActive"
      )
      .lean();

    res.status(200).json({
      success: true,
      total: sources.length,
      pendingVerification: sources.filter(
        (source) => source.changeDetected
      ).length,
      data: sources
    });
  } catch (error) {
    console.error("Get government sources error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch government source status"
    });
  }
};

// ==================================
// GET PENDING SOURCE UPDATES
// ==================================

export const getPendingGovernmentUpdates = async (req, res) => {
  try {
    const updates = await GovernmentSource.find({
      changeDetected: true,
      verificationStatus: "Pending"
    })
      .sort({ lastCheckedAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      total: updates.length,
      data: updates
    });
  } catch (error) {
    console.error("Get pending updates error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch pending government updates"
    });
  }
};

