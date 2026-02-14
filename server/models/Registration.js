const mongoose = require("mongoose");

module.exports = mongoose.model("Registration", {
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event" }
});
