const cron = require("node-cron");
const City = require("../models/City");
const fetchWeather = require("../services/weatherService");


cron.schedule("0 * * * *", async () => {
  console.log("Updating weather data...");

  const cities = await City.find();

  for (let city of cities) {
    const weatherData = await fetchWeather(city.name);

    await City.findByIdAndUpdate(city._id, {
      ...weatherData,
      lastUpdated: new Date()
    });
  }

  console.log("Weather update completed.");
});
