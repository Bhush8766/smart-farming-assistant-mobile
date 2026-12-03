
import { syncMandiPrices } from "../services/mandiSyncService.js";

export const syncMarketPrices = async (req, res) => {
  try {
    console.log("Starting mandi market price synchronization...");

    const result = await syncMandiPrices({
      state: req.query.state || "Maharashtra"
    });

    return res.status(200).json({
      success: true,
      message: "Mandi market prices synchronized successfully.",
      data: result,
      syncedAt: new Date()
    });
  } catch (error) {
    console.error("Market synchronization failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to synchronize mandi market prices.",
      error: error.message
    });
  }
};
