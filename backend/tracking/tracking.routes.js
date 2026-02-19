const express = require("express");

const router = express.Router();

const controller = require("./tracking.controller");


// UPDATE LOCATION

router.post("/update", controller.updateLocation);


// GET TRACKING

router.get("/:rideId", controller.getTracking);


// END RIDE

router.post("/end", controller.endRide);


module.exports = router;
