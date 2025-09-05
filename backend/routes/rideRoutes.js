// === routes/rideRoutes.js ===
const express = require("express");
const router = express.Router();
const { requestRide, updateRideStatus } = require("../controller/ride/rideController");

router.post("/request", requestRide);
router.post("/update", updateRideStatus);

module.exports = router;
