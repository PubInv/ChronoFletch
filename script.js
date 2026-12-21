mapboxgl.accessToken = "";


const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: [75.7873, 26.9124],
    zoom: 5
});

map.addControl(new mapboxgl.NavigationControl());
const points = [
    { lng: 75.7873, lat: 26.9124, time_ms: 1000 },
    { lng: 78.0081, lat: 27.1767, time_ms: 2000 },
    { lng: 77.2090, lat: 28.6139, time_ms: 3000 }
];

map.on("load", () => {
    drawChroniclePath(map, points);
});