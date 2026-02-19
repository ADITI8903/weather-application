const City = require("../models/City");
const fetchWeather = require("../services/weatherService");

/**
 * Convert Date to IST AM/PM format
 */
const formatToIST = (date) => {
  return new Date(date).toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
};


/**
 * @desc    Add a new city to tracking
 * @route   POST /api/cities
 * @access  Public
 */
exports.addCity = async (req, res) => {
  try {
    const { name } = req.body;

    // Validate input
    if (!name || name.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "City name is required"
      });
    }

    const formattedName = name.trim().toLowerCase();

    // Check duplicate city
    const existingCity = await City.findOne({ name: formattedName });
    if (existingCity) {
      return res.status(400).json({
        success: false,
        message: "City is already being tracked"
      });
    }

    // Fetch weather data
    const weatherData = await fetchWeather(formattedName);

    // Store RAW date in DB (IMPORTANT)
    const newCity = await City.create({
      name: formattedName,
      temperature: weatherData.temperature,
      condition: weatherData.condition,
      humidity: weatherData.humidity,
      windSpeed: weatherData.windSpeed,
      sunrise: new Date(weatherData.sunrise),
      sunset: new Date(weatherData.sunset),
      lastUpdated: new Date()
    });

    // Format for response
    const formattedResponse = {
      ...newCity.toObject(),
      sunrise: formatToIST(newCity.sunrise),
      sunset: formatToIST(newCity.sunset)
    };

    res.status(201).json({
      success: true,
      message: "City added successfully",
      data: formattedResponse
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add city",
      error: error.message
    });
  }
};



/**
 * @desc    Get all tracked cities
 * @route   GET /api/cities
 * @access  Public
 */
exports.getCities = async (req, res) => {
  try {
    const cities = await City.find().sort({ createdAt: -1 });

    const formattedCities = cities.map(city => ({
      ...city.toObject(),
      sunrise: formatToIST(city.sunrise),
      sunset: formatToIST(city.sunset)
    }));

    res.status(200).json({
      success: true,
      count: formattedCities.length,
      data: formattedCities
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cities",
      error: error.message
    });
  }
};



/**
 * @desc    Delete a city
 * @route   DELETE /api/cities/:id
 * @access  Public
 */
exports.deleteCity = async (req, res) => {
  try {
    const city = await City.findById(req.params.id);

    if (!city) {
      return res.status(404).json({
        success: false,
        message: "City not found"
      });
    }

    await city.deleteOne();

    res.status(200).json({
      success: true,
      message: "City removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete city",
      error: error.message
    });
  }
};
