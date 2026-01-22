const map = L.map('map')
map.setView([0.80939, 127.33338], 12);
const basemapOSM = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 25,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
const osmHOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
        maxZoom: 25,
        attribution: '© OpenStreetMap contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France'});
const baseMapGoogle = L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
        maxZoom: 25,
        attribution: 'Map by <a href="https://maps.google.com/">Google</a>',
        subdomains:['mt0','mt1','mt2','mt3']});
// Pembuatan Fitur Full Scren       
map.addControl(new L.Control.Fullscreen());   
// ===== HOME SETTING =====
const home = {
    lat: 0.80939,
    lng: 127.33338,
    zoom: 12
};

// ===== HOME BUTTON =====
L.easyButton({
    states: [{
        stateName: 'home-view',
        icon: 'fa-solid fa-house',
        title: 'Kembali ke Home',
        onClick: function (btn, map) {
            map.setView([home.lat, home.lng], home.zoom, {
                animate: true,
                duration: 0.8
            });
        }
    }]
}).addTo(map);
// Pembuatan Fitur My Location
map.addControl(
        L.control.locate({
            locateOptions: {
                enableHighAccuracy: true
            }
        })
    );
// Pemanggialn layer Kelurahan
const wilayahLayer = new L.LayerGroup();
const labelLayer = new L.LayerGroup();

// fungsi warna otomatis berbeda
function getRandomColor() {
    const colors = [
        "#66c2a5","#fc8d62","#8da0cb","#e78ac3",
        "#a6d854","#ffd92f","#e5c494","#b3b3b3",
        "#1f78b4","#33a02c","#fb9a99","#fdbf6f"
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

$.getJSON("./asset/Kota-Ternate-2.geojson", function (data) {

    L.geoJSON(data, {
        style: function (feature) {
            return {
                color: "#333",
                weight: 1,
                fillColor: getRandomColor(),
                fillOpacity: 0.7
            };
        },

        onEachFeature: function (feature, layer) {

    const prop = feature.properties;

    // Format luas → 3 angka di belakang koma
    const luasFormat = parseFloat(prop.LUASWH).toLocaleString("id-ID", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    });

    // ==== POPUP DATA ====
    const popupContent = `
        <b>Provinsi:</b> ${prop.WADMPR}<br>
        <b>Luas Wilayah:</b> ${luasFormat} ha<br>
        <b>Kota:</b> ${prop.WADMKK}<br>
    `;

    layer.bindPopup(popupContent);

    // ==== LABEL TENGAH WILAYAH ====
    const center = layer.getBounds().getCenter();

    L.marker(center, {
        interactive: false,
        icon: L.divIcon({
            className: "label-wilayah",
            html: prop.NAMOBJ.toUpperCase(),
            iconSize: [120, 20]
        })
    }).addTo(labelLayer);
}

    }).addTo(wilayahLayer);

});

wilayahLayer.addTo(map);
labelLayer.addTo(map);

