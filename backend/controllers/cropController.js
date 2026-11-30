
import Crop from "../models/Crop.js";

// ==================================
// ADD NEW CROP
// POST /api/crops
// ==================================
export const addCrop = async (req, res) => {
  try {
    const {
      cropName,
      cropType,
      area,
      plantingDate,
      soilType,
      irrigationMethod,
      expectedHarvestDate,
      notes
    } = req.body;

    if (!cropName || !area || !plantingDate) {
      return res.status(400).json({
        success: false,
        message: "Crop name, area and planting date are required."
      });
    }

    const crop = await Crop.create({
      user: req.user.id,
      cropName,
      cropType,
      area,
      plantingDate,
      soilType,
      irrigationMethod,
      expectedHarvestDate,
      notes
    });

    return res.status(201).json({
      success: true,
      message: "Crop added successfully.",
      crop
    });

  } catch (error) {
    console.error("Add Crop Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add crop.",
      error: error.message
    });
  }
};

// ==================================
// GET ALL FARMER CROPS
// GET /api/crops
// ==================================
export const getMyCrops = async (req, res) => {
  try {
    const crops = await Crop.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: crops.length,
      crops
    });

  } catch (error) {
    console.error("Get Crops Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch crops.",
      error: error.message
    });
  }
};

// ==================================
// GET SINGLE CROP
// GET /api/crops/:id
// ==================================
export const getCropById = async (req, res) => {
  try {
    const crop = await Crop.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found."
      });
    }

    return res.status(200).json({
      success: true,
      crop
    });

  } catch (error) {
    console.error("Get Crop Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch crop.",
      error: error.message
    });
  }
};

// ==================================
// UPDATE CROP
// PUT /api/crops/:id
// ==================================
export const updateCrop = async (req, res) => {
  try {
    const crop = await Crop.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Crop updated successfully.",
      crop
    });

  } catch (error) {
    console.error("Update Crop Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update crop.",
      error: error.message
    });
  }
};

// ==================================
// DELETE CROP
// DELETE /api/crops/:id
// ==================================
export const deleteCrop = async (req, res) => {
  try {
    const crop = await Crop.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: "Crop not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Crop deleted successfully."
    });

  } catch (error) {
    console.error("Delete Crop Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete crop.",
      error: error.message
    });
  }
};
