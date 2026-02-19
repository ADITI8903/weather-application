const mongoose = require("mongoose");

const citySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  temperature: Number,
  condition: String,
  humidity: Number,
  windSpeed: Number,
  sunrise: Date,
  sunset: Date,
  lastUpdated: Date
},
  { timestamps: true }
);

module.exports = mongoose.model("City", citySchema);
