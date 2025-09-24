var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_KecamatanPelakatTinggi_1 = new ol.format.GeoJSON();
var features_KecamatanPelakatTinggi_1 = format_KecamatanPelakatTinggi_1.readFeatures(json_KecamatanPelakatTinggi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanPelakatTinggi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanPelakatTinggi_1.addFeatures(features_KecamatanPelakatTinggi_1);
var lyr_KecamatanPelakatTinggi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanPelakatTinggi_1, 
                style: style_KecamatanPelakatTinggi_1,
                popuplayertitle: 'Kecamatan Pelakat Tinggi',
                interactive: true,
                title: '<img src="styles/legend/KecamatanPelakatTinggi_1.png" /> Kecamatan Pelakat Tinggi'
            });
var format_B2B4Segman1kmz_2 = new ol.format.GeoJSON();
var features_B2B4Segman1kmz_2 = format_B2B4Segman1kmz_2.readFeatures(json_B2B4Segman1kmz_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_B2B4Segman1kmz_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_B2B4Segman1kmz_2.addFeatures(features_B2B4Segman1kmz_2);
var lyr_B2B4Segman1kmz_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_B2B4Segman1kmz_2, 
                style: style_B2B4Segman1kmz_2,
                popuplayertitle: 'B2-B4 Segman1.kmz',
                interactive: true,
                title: '<img src="styles/legend/B2B4Segman1kmz_2.png" /> B2-B4 Segman1.kmz'
            });
var format_B2B4Segman2kmz_3 = new ol.format.GeoJSON();
var features_B2B4Segman2kmz_3 = format_B2B4Segman2kmz_3.readFeatures(json_B2B4Segman2kmz_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_B2B4Segman2kmz_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_B2B4Segman2kmz_3.addFeatures(features_B2B4Segman2kmz_3);
var lyr_B2B4Segman2kmz_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_B2B4Segman2kmz_3, 
                style: style_B2B4Segman2kmz_3,
                popuplayertitle: 'B2-B4 Segman2.kmz',
                interactive: true,
                title: '<img src="styles/legend/B2B4Segman2kmz_3.png" /> B2-B4 Segman2.kmz'
            });
var format_B2B4Segman3kmz_4 = new ol.format.GeoJSON();
var features_B2B4Segman3kmz_4 = format_B2B4Segman3kmz_4.readFeatures(json_B2B4Segman3kmz_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_B2B4Segman3kmz_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_B2B4Segman3kmz_4.addFeatures(features_B2B4Segman3kmz_4);
var lyr_B2B4Segman3kmz_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_B2B4Segman3kmz_4, 
                style: style_B2B4Segman3kmz_4,
                popuplayertitle: 'B2-B4 Segman3.kmz',
                interactive: true,
                title: '<img src="styles/legend/B2B4Segman3kmz_4.png" /> B2-B4 Segman3.kmz'
            });
var format_B5Segman1kmz_5 = new ol.format.GeoJSON();
var features_B5Segman1kmz_5 = format_B5Segman1kmz_5.readFeatures(json_B5Segman1kmz_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_B5Segman1kmz_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_B5Segman1kmz_5.addFeatures(features_B5Segman1kmz_5);
var lyr_B5Segman1kmz_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_B5Segman1kmz_5, 
                style: style_B5Segman1kmz_5,
                popuplayertitle: 'B5 Segman1.kmz',
                interactive: true,
                title: '<img src="styles/legend/B5Segman1kmz_5.png" /> B5 Segman1.kmz'
            });
var format_B5Segman2kmz_6 = new ol.format.GeoJSON();
var features_B5Segman2kmz_6 = format_B5Segman2kmz_6.readFeatures(json_B5Segman2kmz_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_B5Segman2kmz_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_B5Segman2kmz_6.addFeatures(features_B5Segman2kmz_6);
var lyr_B5Segman2kmz_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_B5Segman2kmz_6, 
                style: style_B5Segman2kmz_6,
                popuplayertitle: 'B5 Segman2.kmz',
                interactive: true,
                title: '<img src="styles/legend/B5Segman2kmz_6.png" /> B5 Segman2.kmz'
            });
var format_TitikPembangunan_7 = new ol.format.GeoJSON();
var features_TitikPembangunan_7 = format_TitikPembangunan_7.readFeatures(json_TitikPembangunan_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPembangunan_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPembangunan_7.addFeatures(features_TitikPembangunan_7);
var lyr_TitikPembangunan_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPembangunan_7, 
                style: style_TitikPembangunan_7,
                popuplayertitle: 'Titik Pembangunan',
                interactive: true,
    title: 'Titik Pembangunan<br />\
    <img src="styles/legend/TitikPembangunan_7_0.png" /> B2 & B4 Segman3<br />\
    <img src="styles/legend/TitikPembangunan_7_1.png" /> B2 & B4 Segmen 2<br />\
    <img src="styles/legend/TitikPembangunan_7_2.png" /> B5 sagman1-1<br />\
    <img src="styles/legend/TitikPembangunan_7_3.png" /> B5 Segmen2-0<br />\
    <img src="styles/legend/TitikPembangunan_7_4.png" /> Box 1<br />\
    <img src="styles/legend/TitikPembangunan_7_5.png" /> Box cover1<br />\
    <img src="styles/legend/TitikPembangunan_7_6.png" /> Box1<br />\
    <img src="styles/legend/TitikPembangunan_7_7.png" /> Box2<br />\
    <img src="styles/legend/TitikPembangunan_7_8.png" /> Plat deker 2<br />\
    <img src="styles/legend/TitikPembangunan_7_9.png" /> Plat deker1<br />\
    <img src="styles/legend/TitikPembangunan_7_10.png" /> Plat deker3<br />\
    <img src="styles/legend/TitikPembangunan_7_11.png" /> B5 Sagman 1<br />\
    <img src="styles/legend/TitikPembangunan_7_12.png" /> B5 Segmen 2<br />\
    <img src="styles/legend/TitikPembangunan_7_13.png" /> Box Cover 1<br />\
    <img src="styles/legend/TitikPembangunan_7_14.png" /> Patok GbI 2<br />\
    <img src="styles/legend/TitikPembangunan_7_15.png" /> Plat Duiker 2<br />\
    <img src="styles/legend/TitikPembangunan_7_16.png" /> Plat Duiker1<br />\
    <img src="styles/legend/TitikPembangunan_7_17.png" /> Plat Duiker3<br />\
    <img src="styles/legend/TitikPembangunan_7_18.png" /> B2 - B4 Segman1<br />\
    <img src="styles/legend/TitikPembangunan_7_19.png" /> Patok Gpi 2<br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_KecamatanPelakatTinggi_1.setVisible(true);lyr_B2B4Segman1kmz_2.setVisible(true);lyr_B2B4Segman2kmz_3.setVisible(true);lyr_B2B4Segman3kmz_4.setVisible(true);lyr_B5Segman1kmz_5.setVisible(true);lyr_B5Segman2kmz_6.setVisible(true);lyr_TitikPembangunan_7.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_KecamatanPelakatTinggi_1,lyr_B2B4Segman1kmz_2,lyr_B2B4Segman2kmz_3,lyr_B2B4Segman3kmz_4,lyr_B5Segman1kmz_5,lyr_B5Segman2kmz_6,lyr_TitikPembangunan_7];
lyr_KecamatanPelakatTinggi_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_B2B4Segman1kmz_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_B2B4Segman2kmz_3.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_B2B4Segman3kmz_4.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_B5Segman1kmz_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_B5Segman2kmz_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_TitikPembangunan_7.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'B5 sagman1-1.kmz_Name': 'B5 sagman1-1.kmz_Name', 'B5 Segmen2-0.kmz_Name': 'B5 Segmen2-0.kmz_Name', 'layer': 'layer', 'path': 'path', });
lyr_KecamatanPelakatTinggi_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_B2B4Segman1kmz_2.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_B2B4Segman2kmz_3.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_B2B4Segman3kmz_4.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_B5Segman1kmz_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_B5Segman2kmz_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_TitikPembangunan_7.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'B5 sagman1-1.kmz_Name': 'TextEdit', 'B5 Segmen2-0.kmz_Name': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_KecamatanPelakatTinggi_1.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_B2B4Segman1kmz_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_B2B4Segman2kmz_3.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_B2B4Segman3kmz_4.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_B5Segman1kmz_5.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_B5Segman2kmz_6.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_TitikPembangunan_7.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'B5 sagman1-1.kmz_Name': 'no label', 'B5 Segmen2-0.kmz_Name': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_TitikPembangunan_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});