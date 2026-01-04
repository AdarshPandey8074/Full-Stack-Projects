const mongoose = require("mongoose");

const FocusSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  taskName: {
    type: String,
    required: true,
  },
  durationMinutes: {
    type: Number,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Focus", FocusSchema);
