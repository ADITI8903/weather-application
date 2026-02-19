const express = require("express");
const router = express.Router();
const { getWeatherByCity } = require("../controller/weatherController");

router.get("/:city", getWeatherByCity);

module.exports = router;
