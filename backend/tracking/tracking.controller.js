const Tracking = require("./tracking.model");



// UPDATE LOCATION

const updateLocation = async (req, res) => {

    try {

        const { rideId, providerId, latitude, longitude } = req.body;

        let tracking = await Tracking.findOne({ rideId });


        if (tracking && tracking.status === "completed") {

            tracking.locations = [];

            tracking.status = "active";

        }


        if (!tracking) {

            tracking = new Tracking({

                rideId,
                providerId,
                locations: [],
                status: "active"

            });

        }


        tracking.locations.push({

            lat: latitude,

            lng: longitude,

            time: new Date()

        });


        tracking.status = "active";


        await tracking.save();


        const io = req.app.get("io");


        io.emit("locationUpdate", {

            rideId,

            latitude,

            longitude,

            locations: tracking.locations,

            status: tracking.status

        });


        res.json({ success: true });

    }

    catch (error) {

        res.json({ error: error.message });

    }

};




// GET TRACKING

const getTracking = async (req, res) => {

    const tracking = await Tracking.findOne({

        rideId: req.params.rideId

    });

    res.json(tracking);

};




// END RIDE

const endRide = async (req, res) => {

    const tracking = await Tracking.findOne({

        rideId: req.body.rideId

    });


    if (tracking) {

        tracking.status = "completed";

        await tracking.save();


        const io = req.app.get("io");


        io.emit("rideEnded", {

            rideId: tracking.rideId

        });

    }


    res.json({

        message: "Ride Completed"

    });

};



// ✅ VERY IMPORTANT EXPORT

module.exports = {

    updateLocation,

    getTracking,

    endRide

};
