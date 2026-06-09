var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_MapadeSF_1 = new ol.format.GeoJSON();
var features_MapadeSF_1 = format_MapadeSF_1.readFeatures(json_MapadeSF_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MapadeSF_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MapadeSF_1.addFeatures(features_MapadeSF_1);
var lyr_MapadeSF_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MapadeSF_1, 
                style: style_MapadeSF_1,
                popuplayertitle: ' Mapa de SF',
                interactive: true,
    title: ' Mapa de SF<br />\
    <img src="styles/legend/MapadeSF_1_0.png" /> 1 - 1<br />\
    <img src="styles/legend/MapadeSF_1_1.png" /> 1 - 2<br />\
    <img src="styles/legend/MapadeSF_1_2.png" /> 2 - 4<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_MapadeSF_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_MapadeSF_1];
lyr_MapadeSF_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_MapadeSF_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_MapadeSF_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_MapadeSF_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});