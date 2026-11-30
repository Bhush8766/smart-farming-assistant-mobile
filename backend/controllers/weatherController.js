
import dotenv from "dotenv";

dotenv.config();

// ==================================
// GET CURRENT WEATHER
// GET /api/weather/current?city=Nashik
// ==================================
export const getCurrentWeather = async (req, res) => {
  try {
    const { city } = req.query;

    if (!city || !city.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a city name."
      });
    }

    // Check weather API key
    if (!process.env.WEATHER_API_KEY) {
      return res.status(503).json({
        success: false,
        message: "Weather service is not configured."
      });
    }

    // OpenWeather API request
    const apiUrl = new URL(
      "https://api.openweathermap.org/data/2.5/weather"
    );

    apiUrl.searchParams.set("q", city.trim());
    apiUrl.searchParams.set("appid", process.env.WEATHER_API_KEY);
    apiUrl.searchParams.set("units", "metric");

    const response = await fetch(apiUrl);

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status === 404 ? 404 : 502).json({
        success: false,
        message:
          response.status === 404
            ? "City not found. Please check the city name."
            : "Unable to fetch weather information."
      });
    }

    // Format weather response
    const weather = {
      city: data.name,
      country: data.sys?.country,
      temperature: data.main?.temp,
      feelsLike: data.main?.feels_like,
      humidity: data.main?.humidity,
      pressure: data.main?.pressure,
      windSpeed: data.wind?.speed,
      condition: data.weather?.[0]?.main,
      description: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
      sunrise: data.sys?.sunrise,
      sunset: data.sys?.sunset
    };

    return res.status(200).json({
      success: true,
      message: "Weather fetched successfully.",
      weather
    });

  } catch (error) {
    console.error("Weather API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch weather information."
    });
  }
};
