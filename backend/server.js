const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");

const trackingRoutes = require("./tracking/tracking.routes");

const app = express();
const server = http.createServer(app);

const io = socketIo(server, {
    cors: { origin: "*" }
});

app.set("io", io);

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/freewheels")

.then(() => console.log("MongoDB Connected"))

.catch(err => console.log(err));


app.use("/api/tracking", trackingRoutes);


io.on("connection", () => {

    console.log("User Connected");

});


server.listen(5000, () => {

    console.log("Server running on port 5000");

});
