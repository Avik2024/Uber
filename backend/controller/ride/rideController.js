const Ride = require("../../models/rideModel");

/**
 * Request a new ride.
 * Expects: 
 *  - req.user.id         → set by your auth middleware
 *  - req.body.pickup     → { address, coordinates }
 *  - req.body.drop       → { address, coordinates }
 */
exports.requestRide = async (req, res) => {
  try {
    const { pickup, drop } = req.body;
    if (!pickup || !drop) {
      return res.status(400).json({ message: "Pickup and drop locations are required." });
    }

    const newRide = await Ride.create({
      userId: req.user.id,
      pickup,
      drop,
      status: "requested"
    });

    res.status(201).json({
      message: "Ride requested successfully",
      ride: newRide
    });
  } catch (err) {
    console.error("requestRide error:", err.message);
    res.status(500).json({ error: "Could not request ride." });
  }
};

/**
 * Update an existing ride's status.
 * Expects:
 *  - req.user.id           → to verify driver/user permission (optional)
 *  - req.body.rideId       → ID of the ride to update
 *  - req.body.status       → one of ["accepted","ongoing","completed","cancelled"]
 */
exports.updateRideStatus = async (req, res) => {
  try {
    const { rideId, status } = req.body;
    if (!rideId || !status) {
      return res.status(400).json({ message: "rideId and new status are required." });
    }

    const allowedStatuses = ["requested","accepted","ongoing","completed","cancelled"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const ride = await Ride.findById(rideId);
    if (!ride) {
      return res.status(404).json({ message: "Ride not found." });
    }

    // Optional: verify that only the driver or the user can perform certain transitions

    ride.status = status;
    await ride.save();

    res.json({ message: "Ride status updated", ride });
  } catch (err) {
    console.error("updateRideStatus error:", err.message);
    res.status(500).json({ error: "Could not update ride status." });
  }
};
