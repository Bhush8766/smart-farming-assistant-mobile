
import mongoose from "mongoose";
import Market from "../models/Market.js";

// ==================================
// ADD NEW MARKET
// ==================================

export const addNearbyMarket = async (req, res) => {
  try {
    const {
      name,
      district,
      state,
      address,
      latitude,
      longitude
    } = req.body;

    if (
      !name ||
      !district ||
      !state ||
      latitude === undefined ||
      longitude === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, district, state, latitude and longitude are required."
      });
    }

    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid latitude or longitude."
      });
    }

    const existingMarket = await Market.findOne({
      name: name.trim(),
      district: district.trim(),
      state: state.trim()
    });

    if (existingMarket) {
      return res.status(409).json({
        success: false,
        message: "This market is already registered."
      });
    }

    const market = await Market.create({
      name: name.trim(),
      district: district.trim(),
      state: state.trim(),
      address: address || "",
      location: {
        type: "Point",
        coordinates: [lng, lat]
      }
    });

    return res.status(201).json({
      success: true,
      message: "Nearby market added successfully.",
      data: market
    });

  } catch (error) {
    console.error("Add Nearby Market Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add nearby market.",
      error: error.message
    });
  }
};

// ==================================
// GET ALL MARKETS
// ==================================

export const getAllNearbyMarkets = async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(
      Math.max(Number(req.query.limit) || 20, 1),
      100
    );

    const search = req.query.search?.trim();

    const filter = {};

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { district: { $regex: escapedSearch, $options: "i" } },
        { state: { $regex: escapedSearch, $options: "i" } }
      ];
    }

    const [markets, total] = await Promise.all([
      Market.find(filter)
        .sort({ name: 1 })
        .skip((page - 1) * limit)
        .limit(limit),

      Market.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: markets
    });

  } catch (error) {
    console.error("Get Nearby Markets Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch markets.",
      error: error.message
    });
  }
};

// ==================================
// UPDATE MARKET
// ==================================

export const updateNearbyMarket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid market ID."
      });
    }

    const market = await Market.findById(id);

    if (!market) {
      return res.status(404).json({
        success: false,
        message: "Market not found."
      });
    }

    const {
      name,
      district,
      state,
      address,
      latitude,
      longitude,
      isActive
    } = req.body;

    if (name !== undefined) market.name = name.trim();
    if (district !== undefined) market.district = district.trim();
    if (state !== undefined) market.state = state.trim();
    if (address !== undefined) market.address = address;
    if (typeof isActive === "boolean") market.isActive = isActive;

    if (latitude !== undefined || longitude !== undefined) {
      const lat = Number(latitude ?? market.location.coordinates[1]);
      const lng = Number(longitude ?? market.location.coordinates[0]);

      if (
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        lat < -90 ||
        lat > 90 ||
        lng < -180 ||
        lng > 180
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid latitude or longitude."
        });
      }

      market.location = {
        type: "Point",
        coordinates: [lng, lat]
      };
    }

    await market.save();

    return res.status(200).json({
      success: true,
      message: "Market updated successfully.",
      data: market
    });

  } catch (error) {
    console.error("Update Nearby Market Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update market.",
      error: error.message
    });
  }
};

// ==================================
// DELETE MARKET
// ==================================

export const deleteNearbyMarket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid market ID."
      });
    }

    const market = await Market.findByIdAndDelete(id);

    if (!market) {
      return res.status(404).json({
        success: false,
        message: "Market not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Market deleted successfully."
    });

  } catch (error) {
    console.error("Delete Nearby Market Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete market.",
      error: error.message
    });
  }
};
