const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config({ path: path.resolve(__dirname, ".env") });

console.log("MONGO_URI =", process.env.MONGO_URI);

const connectDB = require("./config/db");
connectDB();


// Initialize express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/cities", require("./routes/cityRoutes"));
app.use("/api/weather", require("./routes/weatherRoutes"));

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Weather API Backend is running 🚀"
  });
});

// Cron Job (Hourly Weather Update)
require("./jobs/weatherUpdater");

// Global Error Handler (Optional but Recommended)
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
