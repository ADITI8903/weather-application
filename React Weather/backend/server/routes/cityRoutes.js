const express = require("express");
const router = express.Router();
const {
  addCity,
  getCities,
  deleteCity
} = require("../controller/CityController");

router.post("/", addCity);
router.get("/", getCities);
router.delete("/:id", deleteCity);

module.exports = router;
