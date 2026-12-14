var wms_layers = [];


        var lyr_Carto_0 = new ol.layer.Tile({
            'title': 'Carto',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png?key=cb1_3usm_1_0d7e153a37374395c55bee13'
            })
        });
var format_temakort_ragr1002Folkeskoler_1 = new ol.format.GeoJSON();
var features_temakort_ragr1002Folkeskoler_1 = format_temakort_ragr1002Folkeskoler_1.readFeatures(json_temakort_ragr1002Folkeskoler_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_temakort_ragr1002Folkeskoler_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_temakort_ragr1002Folkeskoler_1.addFeatures(features_temakort_ragr1002Folkeskoler_1);
var lyr_temakort_ragr1002Folkeskoler_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_temakort_ragr1002Folkeskoler_1, 
                style: style_temakort_ragr1002Folkeskoler_1,
                popuplayertitle: 'temakort_ragr1002 — Folkeskoler',
                interactive: true,
                title: '<img src="styles/legend/temakort_ragr1002Folkeskoler_1.png" /> temakort_ragr1002 — Folkeskoler'
            });
var format_temakort_ragr1002Togstationer_2 = new ol.format.GeoJSON();
var features_temakort_ragr1002Togstationer_2 = format_temakort_ragr1002Togstationer_2.readFeatures(json_temakort_ragr1002Togstationer_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_temakort_ragr1002Togstationer_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_temakort_ragr1002Togstationer_2.addFeatures(features_temakort_ragr1002Togstationer_2);
var lyr_temakort_ragr1002Togstationer_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_temakort_ragr1002Togstationer_2, 
                style: style_temakort_ragr1002Togstationer_2,
                popuplayertitle: 'temakort_ragr1002 — Togstationer',
                interactive: true,
                title: '<img src="styles/legend/temakort_ragr1002Togstationer_2.png" /> temakort_ragr1002 — Togstationer'
            });

lyr_Carto_0.setVisible(true);lyr_temakort_ragr1002Folkeskoler_1.setVisible(true);lyr_temakort_ragr1002Togstationer_2.setVisible(true);
var layersList = [lyr_Carto_0,lyr_temakort_ragr1002Folkeskoler_1,lyr_temakort_ragr1002Togstationer_2];
lyr_temakort_ragr1002Folkeskoler_1.set('fieldAliases', {'fid': 'fid', 'Skolenavn': 'Skolenavn', 'Adresse': 'Adresse', 'By': 'By', 'Hjemmeside': 'Hjemmeside', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_na': 'display_na', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_temakort_ragr1002Togstationer_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_temakort_ragr1002Folkeskoler_1.set('fieldImages', {'fid': 'TextEdit', 'Skolenavn': 'TextEdit', 'Adresse': 'TextEdit', 'By': 'TextEdit', 'Hjemmeside': 'TextEdit', 'result_num': 'Hidden', 'osm_id': 'Hidden', 'display_na': 'Hidden', 'category': 'Hidden', 'type': 'Hidden', 'latlong': 'Hidden', });
lyr_temakort_ragr1002Togstationer_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'Hidden', 'Name': 'TextEdit', 'description': 'Hidden', 'timestamp': 'Hidden', 'begin': 'Hidden', 'end': 'Hidden', 'altitudeMode': 'Hidden', 'tessellate': 'Hidden', 'extrude': 'Hidden', 'visibility': 'Hidden', 'drawOrder': 'Hidden', 'icon': 'Hidden', });
lyr_temakort_ragr1002Folkeskoler_1.set('fieldLabels', {'fid': 'no label', 'Skolenavn': 'no label', 'Adresse': 'no label', 'By': 'no label', 'Hjemmeside': 'no label', });
lyr_temakort_ragr1002Togstationer_2.set('fieldLabels', {'fid': 'no label', 'Name': 'no label', });
lyr_temakort_ragr1002Togstationer_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});