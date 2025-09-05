// === models/rideModel.js ===
const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  pickup: {
    address: String,
    coordinates: [Number]
  },
  drop: {
    address: String,
    coordinates: [Number]
  },
  status: { type: String, enum: ["requested", "accepted", "ongoing", "completed", "cancelled"], default: "requested" },
  fare: Number,
  distance: Number,
  timeEstimate: Number
}, { timestamps: true });

module.exports = mongoose.model("Ride", rideSchema);

