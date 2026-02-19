const mongoose = require("mongoose");

const trackingSchema = new mongoose.Schema({

    rideId: String,

    providerId: String,

    status: {

        type: String,

        default: "active"

    },

    locations: [

        {

            lat: Number,

            lng: Number,

            time: Date

        }

    ]

});

module.exports = mongoose.model("Tracking", trackingSchema);
