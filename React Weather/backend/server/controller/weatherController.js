const fetchWeather = require("../services/weatherService");

/**
 * @desc    Get current weather for a specific city (live API call)
 * @route   GET /api/weather/:city
 * @access  Public
 */
exports.getWeatherByCity = async (req, res) => {
  try {
    const { city } = req.params;

    // 1️⃣ Validate input
    if (!city || city.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "City name is required"
      });
    }

    const formattedCity = city.trim().toLowerCase();

    // 2️⃣ Fetch weather from service layer
    const weatherData = await fetchWeather(formattedCity);

    // 3️⃣ Convert UTC → IST
    const convertToIST = (utcTime) => {
      return new Date(utcTime).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
    };

    // 4️⃣ Send structured response
    res.status(200).json({
      success: true,
      message: "Weather data fetched successfully",
      data: {
        ...weatherData,
        city: formattedCity,
        temperature: Math.round(weatherData.temperature),
        sunrise: convertToIST(weatherData.sunrise),
        sunset: convertToIST(weatherData.sunset)
      }
    });

  } catch (error) {
    if (error.response) {
      return res.status(error.response.status).json({
        success: false,
        message: error.response.data?.message || "Weather API error"
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to fetch weather data",
      error: error.message
    });
  }
};
