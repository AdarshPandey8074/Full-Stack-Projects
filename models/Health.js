const mongoose = require("mongoose");

const HealthSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  activityType: {
    type: String,
    required: true,
  },
  durationMinutes: {
    type: Number,
    required: true,
  },
  caloriesBurnt: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Health", HealthSchema);
