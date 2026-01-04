const mongoose = require("mongoose");

const StudySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  taskName: {
    type: String,
    required: true,
  },
  timeAllotted: {
    type: Number,
    required: true,
  },
  activityType: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Study", StudySchema);
