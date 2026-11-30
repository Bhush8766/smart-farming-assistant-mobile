
import User from "../models/User.js";

// ==================================
// GET FARMER PROFILE
// GET /api/auth/profile
// ==================================
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    return res.status(200).json({
      success: true,
      user
    });

  } catch (error) {
    console.error("Get Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
      error: error.message
    });
  }
};

// ==================================
// UPDATE FARMER PROFILE
// PUT /api/auth/profile
// ==================================
export const updateProfile = async (req, res) => {
  try {
    const {
      name,
      mobile,
      address,
      village,
      district,
      state,
      preferredLanguage,
      farmSize
    } = req.body;

    if (mobile && !/^[0-9]{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit mobile number."
      });
    }

    const allowedUpdates = {
      name,
      mobile,
      address,
      village,
      district,
      state,
      preferredLanguage,
      farmSize
    };

    // Remove undefined values
    Object.keys(allowedUpdates).forEach((key) => {
      if (allowedUpdates[key] === undefined) {
        delete allowedUpdates[key];
      }
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      allowedUpdates,
      {
        new: true,
        runValidators: true
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile.",
      error: error.message
    });
  }
};
