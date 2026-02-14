const mongoose = require("mongoose");

module.exports = mongoose.model("Event", {
  name: String,
  organizer: String,
  location: String,
  date: Date,
  description: String,
  capacity: Number,
  category: String
});
