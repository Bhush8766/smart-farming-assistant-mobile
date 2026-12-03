
import GovernmentSource from "../models/GovernmentSource.js";

export const verifyGovernmentSource = async (req, res) => {
  try {
    const { id } = req.params;

    const source = await GovernmentSource.findById(id);

    if (!source) {
      return res.status(404).json({
        success: false,
        message: "Government source not found"
      });
    }

    if (!source.changeDetected) {
      return res.status(400).json({
        success: false,
        message: "No detected change is waiting for review"
      });
    }

    source.verificationStatus = "Verified";
    source.changeDetected = false;
    source.errorMessage = "";

    await source.save();

    return res.status(200).json({
      success: true,
      message: "Government source marked as reviewed",
      data: source
    });
  } catch (error) {
    console.error("Verify government source error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify government source"
    });
  }
};
