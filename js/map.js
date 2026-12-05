// Leaflet-kaart op de contactpagina, gecentreerd op Sint-Antonius (Zoersel).
// Coördinaten: GeoNames, Sint-Antonius (N 51°16′00″, O 4°38′19″).
const SINT_ANTONIUS = [51.2667, 4.6386];

const map = L.map("map", { scrollWheelZoom: false }).setView(SINT_ANTONIUS, 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers',
}).addTo(map);

// Eigen icoon in plaats van de blauwe standaardspeld van Leaflet.
const ownIcon = L.icon({
  iconUrl: "./images/map-marker.svg",
  iconSize: [40, 52],
  iconAnchor: [20, 51],
  popupAnchor: [0, -46],
});

L.marker(SINT_ANTONIUS, {
  icon: ownIcon,
  alt: "Locatie van Jurre Claessens in Sint-Antonius, Zoersel",
  title: "Sint-Antonius, Zoersel",
})
  .addTo(map)
  .bindPopup("<strong>Jurre Claessens</strong><br />Sint-Antonius, Zoersel");
