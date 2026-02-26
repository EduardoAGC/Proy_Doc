var map = L.map('map', {
center: [19.412955, -99.152019],
zoom: 16,
minZoom: 10,
maxZoom: 20,
});

var basemapOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <ahref="http://osm.org/copyright"> OpenStreetMap</a> contributor'
});
basemapOSM.addTo(map);

var googlesat = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',{	maxZoom:	20,subdomains:['mt0','mt1','mt2','mt3']});
googlesat.addTo(map);

var googleTerrain = L.tileLayer('http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',{	maxZoom:	20,subdomains:['mt0','mt1','mt2','mt3']});
googleTerrain.addTo(map);


var wmsUrl = 'https://gaia.inegi.org.mx/NLB/tunnel/wms/wms61?';
var ortoDoc = L.tileLayer.wms(wmsUrl, {
    layers: 'inegi:ortoimagen',   // ⚠️ Cambiar por el nombre real de la capa
    format: 'image/png',
    transparent: true,
    version: '1.1.1'
});

ortoDoc.addTo(map);


var Banco = L.tileLayer.wms("http://localhost:8080/geoserver/Proy_Doc/wms?", {
    layers: "Proy_Doc:Banco", //gisweb: Banco
    format: 'image/png',
    transparent: true,
    version: '1.1.1',
    attribution: "SENCICO"
});
Banco.addTo(map);

var Escuela = L.tileLayer.wms("http://localhost:8080/geoserver/Proy_Doc/wms?", {
    layers: "Proy_Doc:Escuela", //gisweb: Escuela
    format: 'image/png',
    transparent: true,
    version: '1.1.1',
    attribution: "SENCICO"
});
Escuela.addTo(map);

var Farmacia = L.tileLayer.wms("http://localhost:8080/geoserver/Proy_Doc/wms?", {
    layers: "Proy_Doc:Farmacia", //gisweb: Farmacia
    format: 'image/png',
    transparent: true,
    version: '1.1.1',
    attribution: "SENCICO"
});
Farmacia.addTo(map);

var Hospital = L.tileLayer.wms("http://localhost:8080/geoserver/Proy_Doc/wms?", {
    layers: "Proy_Doc:Hospital", //gisweb: Hospital
    format: 'image/png',
    transparent: true,
    version: '1.1.1',
    attribution: "SENCICO"
});
Hospital.addTo(map);

var Mercado = L.tileLayer.wms("http://localhost:8080/geoserver/Proy_Doc/wms?", {
    layers: "Proy_Doc:Mercado", //gisweb: Mercado
    format: 'image/png',
    transparent: true,
    version: '1.1.1',
    attribution: "SENCICO"
});
Mercado.addTo(map);

var baseMaps = {
    "OSM": basemapOSM,
    "Satellite": googlesat,
    "Terrain": googleTerrain,
    "Ortomosaico":ortoDoc
};

var overlayMaps = {
    "Banco": Banco,
    "Escuela": Escuela,
    "Farmacia": Farmacia,
    "Hospital": Hospital,
    "Mercado": Mercado
};

L.control.layers(baseMaps, overlayMaps,{
position: 'topright', // 'topleft', 'bottomleft', 'bottomright'
collapsed: false // true
}).addTo(map);

L.control.scale({
imperial: false
}).addTo(map);

