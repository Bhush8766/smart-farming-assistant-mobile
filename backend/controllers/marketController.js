
import MarketPrice from "../models/MarketPrice.js";

// GET /api/market
// Get and filter market prices
export const getMarketPrices = async (req, res) => {
  try {
    const {
      search,
      crop,
      state,
      district,
      market,
      page = 1,
      limit = 20
    } = req.query;

    const filters = {};

    if (search) {
      filters.$or = [
        { crop: { $regex: search, $options: "i" } },
        { market: { $regex: search, $options: "i" } },
        { district: { $regex: search, $options: "i" } }
      ];
    }

    if (crop) {
      filters.crop = {
        $regex: crop,
        $options: "i"
      };
    }

    if (state) {
      filters.state = {
        $regex: state,
        $options: "i"
      };
    }

    if (district) {
      filters.district = {
        $regex: district,
        $options: "i"
      };
    }

    if (market) {
      filters.market = {
        $regex: market,
        $options: "i"
      };
    }

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(
      100,
      Math.max(1, Number(limit) || 20)
    );

    const total = await MarketPrice.countDocuments(filters);

    const prices = await MarketPrice.find(filters)
      .sort({ priceDate: -1, createdAt: -1 })
      .skip((currentPage - 1) * pageLimit)
      .limit(pageLimit)
      .lean();

    return res.status(200).json({
      success: true,
      message: "Market prices fetched successfully",
      total,
      page: currentPage,
      totalPages: Math.ceil(total / pageLimit),
      data: prices
    });
  } catch (error) {
    console.error("Get Market Prices Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch market prices",
      error: error.message
    });
  }
};

// GET /api/market/:id
// Get one market price
export const getMarketPriceById = async (req, res) => {
  try {
    const price = await MarketPrice.findById(req.params.id);

    if (!price) {
      return res.status(404).json({
        success: false,
        message: "Market price not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: price
    });
  } catch (error) {
    console.error("Get Market Price Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch market price",
      error: error.message
    });
  }
};

// POST /api/market
// Add market price
export const addMarketPrice = async (req, res) => {
  try {
    const {
      crop,
      market,
      district,
      state,
      minPrice,
      maxPrice,
      modalPrice,
      unit,
      priceDate,
      source
    } = req.body;

    if (
      !crop ||
      !market ||
      !district ||
      !state ||
      minPrice === undefined ||
      maxPrice === undefined ||
      modalPrice === undefined ||
      !priceDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required market price fields"
      });
    }

    const price = await MarketPrice.create({
      crop,
      market,
      district,
      state,
      minPrice,
      maxPrice,
      modalPrice,
      unit,
      priceDate,
      source
    });

    return res.status(201).json({
      success: true,
      message: "Market price added successfully",
      data: price
    });
  } catch (error) {
    console.error("Add Market Price Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to add market price"
    });
  }
};

// PUT /api/market/:id
// Update market price
export const updateMarketPrice = async (req, res) => {
  try {
    const price = await MarketPrice.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!price) {
      return res.status(404).json({
        success: false,
        message: "Market price not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Market price updated successfully",
      data: price
    });
  } catch (error) {
    console.error("Update Market Price Error:", error);

    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update market price"
    });
  }
};

// DELETE /api/market/:id
// Delete market price
export const deleteMarketPrice = async (req, res) => {
  try {
    const price = await MarketPrice.findByIdAndDelete(
      req.params.id
    );

    if (!price) {
      return res.status(404).json({
        success: false,
        message: "Market price not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Market price deleted successfully"
    });
  } catch (error) {
    console.error("Delete Market Price Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete market price",
      error: error.message
    });
  }
};
