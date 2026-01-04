const mongoose = require("mongoose");

const WaterSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  amountML: {
    type: Number,
    required: true,
  },
  time: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Water", WaterSchema);
