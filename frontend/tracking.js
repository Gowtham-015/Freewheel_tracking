let map;

let marker;

let polyline;

let path = [];

const socket = io("http://localhost:5000");



function initMap() {

map = new google.maps.Map(document.getElementById("map"), {

center: { lat: 12.9716, lng: 77.5946 },

zoom: 13

});

}



// LOCATION UPDATE

socket.on("locationUpdate", data => {

document.getElementById("status").innerText = "Ride Ongoing";


const position = {

lat: data.latitude,

lng: data.longitude

};


path.push(position);


// REMOVE OLD

if (marker) marker.setMap(null);


marker = new google.maps.Marker({

position,

map

});


map.panTo(position);


// DRAW ROUTE

if (polyline) polyline.setMap(null);


polyline = new google.maps.Polyline({

path,

strokeColor: "red",

strokeWeight: 5,

map

});

});




// END RIDE

socket.on("rideEnded", data => {

document.getElementById("status").innerText = "Ride Completed";


if (polyline) polyline.setMap(null);

});
