
import Market from "../models/Market.js";

const markets = [
  {
    name: "Krushi Utpanna Bajar Samiti Umarane (Old)",
    district: "Nashik",
    state: "Maharashtra",
    address: "Umarane, Nashik, Maharashtra",
    location: {
      type: "Point",
      coordinates: [
        74.36272749756694,
        20.422016677084212
      ]
    },
    isActive: true
  },
  {
    name: "Krushi Utpanna Bazar Samiti, Satana",
    district: "Nashik",
    state: "Maharashtra",
    address: "Satana, Nashik, Maharashtra",
    location: {
      type: "Point",
      coordinates: [
        74.20920107789173,
        20.592147938272355
      ]
    },
    isActive: true
  },
  {
    name: "Krushi Utpanna Bazar Samiti Nampur",
    district: "Nashik",
    state: "Maharashtra",
    address: "Nampur, Nashik, Maharashtra",
    location: {
      type: "Point",
      coordinates: [
        74.3120400950903,
        20.726287670670573
      ]
    },
    isActive: true
  }
];

export const seedNearbyMarkets = async () => {
  try {
    for (const market of markets) {
      await Market.findOneAndUpdate(
        {
          name: market.name,
          district: market.district,
          state: market.state
        },
        {
          $set: market
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true
        }
      );

      console.log(
        `${market.name} synchronized successfully.`
      );
    }
  } catch (error) {
    console.error(
      "Nearby market synchronization failed:",
      error.message
    );
  }
};
