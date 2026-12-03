
import Market from "../models/Market.js";
import MarketPrice from "../models/MarketPrice.js";

export const getNearbyMarkets = async (req, res) => {
  try {
    const latitude = Number(req.query.latitude);
    const longitude = Number(req.query.longitude);

    const radius = Math.min(
      Math.max(Number(req.query.radius) || 50, 1),
      200
    );

    const limit = Math.min(
      Math.max(Number(req.query.limit) || 20, 1),
      100
    );

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid latitude and longitude are required."
      });
    }

    // Find nearby markets using GPS coordinates.
    const markets = await Market.aggregate([
      {
        $geoNear: {
          near: {
            type: "Point",
            coordinates: [longitude, latitude]
          },
          key: "location",
          distanceField: "distanceInMeters",
          maxDistance: radius * 1000,
          spherical: true,
          query: {
            isActive: true
          }
        }
      },
      {
        $limit: limit
      },
      {
        $project: {
          name: 1,
          district: 1,
          state: 1,
          address: 1,
          location: 1,
          distanceInMeters: 1
        }
      }
    ]);

    // Attach latest available crop prices to each market.
    const nearbyMarkets = await Promise.all(
      markets.map(async (market) => {
        const prices = await MarketPrice.aggregate([
          {
            $match: {
              market: market.name,
              district: market.district,
              state: market.state
            }
          },
          {
            $sort: {
              priceDate: -1
            }
          },
          {
            $group: {
              _id: "$crop",
              minPrice: { $first: "$minPrice" },
              maxPrice: { $first: "$maxPrice" },
              modalPrice: { $first: "$modalPrice" },
              priceDate: { $first: "$priceDate" },
              unit: { $first: "$unit" }
            }
          },
          {
            $sort: {
              _id: 1
            }
          }
        ]);

        return {
          ...market,
          distanceInKm: Number(
            (market.distanceInMeters / 1000).toFixed(2)
          ),
          prices
        };
      })
    );

    return res.status(200).json({
      success: true,
      total: nearbyMarkets.length,
      radiusInKm: radius,
      data: nearbyMarkets
    });

  } catch (error) {
    console.error("Nearby Market Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch nearby markets.",
      error: error.message
    });
  }
};
