mapboxgl.accessToken = "enter-your-mapbox-token";

const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: [75.7873, 26.9124],
    zoom: 5
});

map.addControl(new mapboxgl.NavigationControl());