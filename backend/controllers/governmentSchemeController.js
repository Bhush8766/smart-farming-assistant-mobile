
import GovernmentScheme from "../models/GovernmentScheme.js";

// ==================================
// GET ALL GOVERNMENT SCHEMES
// ==================================

export const getGovernmentSchemes = async (req, res) => {
  try {
    const {
      search = "",
      category = "",
      state = ""
    } = req.query;

    const filter = {
      isActive: true
    };

    if (search.trim()) {
      filter.$or = [
        { schemeName: { $regex: search.trim(), $options: "i" } },
        { shortDescription: { $regex: search.trim(), $options: "i" } }
      ];
    }

    if (category && category !== "All") {
      filter.category = category;
    }

    if (state && state !== "All") {
      filter.state = state;
    }

    const schemes = await GovernmentScheme.find(filter)
      .sort({ schemeName: 1 })
      .lean();

    res.status(200).json({
      success: true,
      total: schemes.length,
      data: schemes
    });
  } catch (error) {
    console.error("Get government schemes error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch government schemes"
    });
  }
};

// ==================================
// GET SINGLE SCHEME DETAILS
// ==================================

export const getGovernmentSchemeById = async (req, res) => {
  try {
    const scheme = await GovernmentScheme.findOne({
      _id: req.params.id,
      isActive: true
    }).lean();

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Government scheme not found"
      });
    }

    res.status(200).json({
      success: true,
      data: scheme
    });
  } catch (error) {
    console.error("Get government scheme error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch scheme details"
    });
  }
};
