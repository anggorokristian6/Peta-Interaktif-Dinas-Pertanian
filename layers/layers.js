var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_WilayahKerjaBPP_1 = new ol.format.GeoJSON();
var features_WilayahKerjaBPP_1 = format_WilayahKerjaBPP_1.readFeatures(json_WilayahKerjaBPP_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahKerjaBPP_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahKerjaBPP_1.addFeatures(features_WilayahKerjaBPP_1);
var lyr_WilayahKerjaBPP_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahKerjaBPP_1, 
                style: style_WilayahKerjaBPP_1,
                popuplayertitle: 'Wilayah Kerja BPP',
                interactive: true,
    title: 'Wilayah Kerja BPP<br />\
    <img src="styles/legend/WilayahKerjaBPP_1_0.png" /> BPP Kahut<br />\
    <img src="styles/legend/WilayahKerjaBPP_1_1.png" /> BPP Kurun<br />\
    <img src="styles/legend/WilayahKerjaBPP_1_2.png" /> BPP Manuhing<br />\
    <img src="styles/legend/WilayahKerjaBPP_1_3.png" /> BPP Mihing Raya<br />\
    <img src="styles/legend/WilayahKerjaBPP_1_4.png" /> BPP Rungan<br />\
    <img src="styles/legend/WilayahKerjaBPP_1_5.png" /> BPP Tewah<br />' });
var format_AdministrasiKecamatan_2 = new ol.format.GeoJSON();
var features_AdministrasiKecamatan_2 = format_AdministrasiKecamatan_2.readFeatures(json_AdministrasiKecamatan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AdministrasiKecamatan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdministrasiKecamatan_2.addFeatures(features_AdministrasiKecamatan_2);
var lyr_AdministrasiKecamatan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdministrasiKecamatan_2, 
                style: style_AdministrasiKecamatan_2,
                popuplayertitle: 'Administrasi Kecamatan',
                interactive: true,
                title: '<img src="styles/legend/AdministrasiKecamatan_2.png" /> Administrasi Kecamatan'
            });
var format_Peternakan_3 = new ol.format.GeoJSON();
var features_Peternakan_3 = format_Peternakan_3.readFeatures(json_Peternakan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peternakan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peternakan_3.addFeatures(features_Peternakan_3);
var lyr_Peternakan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peternakan_3, 
                style: style_Peternakan_3,
                popuplayertitle: 'Peternakan',
                interactive: true,
    title: 'Peternakan<br />\
    <img src="styles/legend/Peternakan_3_0.png" /> Babi<br />\
    <img src="styles/legend/Peternakan_3_1.png" /> Sapi<br />' });
var format_CetakSawahRakyat_4 = new ol.format.GeoJSON();
var features_CetakSawahRakyat_4 = format_CetakSawahRakyat_4.readFeatures(json_CetakSawahRakyat_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CetakSawahRakyat_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CetakSawahRakyat_4.addFeatures(features_CetakSawahRakyat_4);
var lyr_CetakSawahRakyat_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CetakSawahRakyat_4, 
                style: style_CetakSawahRakyat_4,
                popuplayertitle: 'Cetak Sawah Rakyat',
                interactive: true,
    title: 'Cetak Sawah Rakyat<br />\
    <img src="styles/legend/CetakSawahRakyat_4_0.png" /> CS 2016<br />\
    <img src="styles/legend/CetakSawahRakyat_4_1.png" /> CS 2017<br />\
    <img src="styles/legend/CetakSawahRakyat_4_2.png" /> CS 2018<br />' });
var format_SIDCetakSawah_5 = new ol.format.GeoJSON();
var features_SIDCetakSawah_5 = format_SIDCetakSawah_5.readFeatures(json_SIDCetakSawah_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIDCetakSawah_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIDCetakSawah_5.addFeatures(features_SIDCetakSawah_5);
var lyr_SIDCetakSawah_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIDCetakSawah_5, 
                style: style_SIDCetakSawah_5,
                popuplayertitle: 'SID Cetak Sawah',
                interactive: true,
    title: 'SID Cetak Sawah<br />\
    <img src="styles/legend/SIDCetakSawah_5_0.png" /> SID 2019<br />' });
var format_SIDOPLASawah_6 = new ol.format.GeoJSON();
var features_SIDOPLASawah_6 = format_SIDOPLASawah_6.readFeatures(json_SIDOPLASawah_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SIDOPLASawah_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SIDOPLASawah_6.addFeatures(features_SIDOPLASawah_6);
var lyr_SIDOPLASawah_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SIDOPLASawah_6, 
                style: style_SIDOPLASawah_6,
                popuplayertitle: 'SID OPLA Sawah',
                interactive: true,
                title: '<img src="styles/legend/SIDOPLASawah_6.png" /> SID OPLA Sawah'
            });
var format_BPPDinasPertanian_7 = new ol.format.GeoJSON();
var features_BPPDinasPertanian_7 = format_BPPDinasPertanian_7.readFeatures(json_BPPDinasPertanian_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BPPDinasPertanian_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BPPDinasPertanian_7.addFeatures(features_BPPDinasPertanian_7);
var lyr_BPPDinasPertanian_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BPPDinasPertanian_7, 
                style: style_BPPDinasPertanian_7,
                popuplayertitle: 'BPP Dinas Pertanian',
                interactive: true,
                title: '<img src="styles/legend/BPPDinasPertanian_7.png" /> BPP Dinas Pertanian'
            });
var format_KantordanUPTDistanGumas_8 = new ol.format.GeoJSON();
var features_KantordanUPTDistanGumas_8 = format_KantordanUPTDistanGumas_8.readFeatures(json_KantordanUPTDistanGumas_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KantordanUPTDistanGumas_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KantordanUPTDistanGumas_8.addFeatures(features_KantordanUPTDistanGumas_8);
var lyr_KantordanUPTDistanGumas_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KantordanUPTDistanGumas_8, 
                style: style_KantordanUPTDistanGumas_8,
                popuplayertitle: 'Kantor dan UPT Distan Gumas',
                interactive: true,
    title: 'Kantor dan UPT Distan Gumas<br />\
    <img src="styles/legend/KantordanUPTDistanGumas_8_0.png" /> DINAS<br />\
    <img src="styles/legend/KantordanUPTDistanGumas_8_1.png" /> UPTD<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_WilayahKerjaBPP_1.setVisible(true);lyr_AdministrasiKecamatan_2.setVisible(true);lyr_Peternakan_3.setVisible(true);lyr_CetakSawahRakyat_4.setVisible(true);lyr_SIDCetakSawah_5.setVisible(true);lyr_SIDOPLASawah_6.setVisible(true);lyr_BPPDinasPertanian_7.setVisible(true);lyr_KantordanUPTDistanGumas_8.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_WilayahKerjaBPP_1,lyr_AdministrasiKecamatan_2,lyr_Peternakan_3,lyr_CetakSawahRakyat_4,lyr_SIDCetakSawah_5,lyr_SIDOPLASawah_6,lyr_BPPDinasPertanian_7,lyr_KantordanUPTDistanGumas_8];
lyr_WilayahKerjaBPP_1.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WKBPP': 'WKBPP', });
lyr_AdministrasiKecamatan_2.set('fieldAliases', {'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', });
lyr_Peternakan_3.set('fieldAliases', {'Id': 'Id', 'Kabupaten': 'Kabupaten', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Luas': 'Luas', 'Ternak': 'Ternak', 'Pemilik': 'Pemilik', 'Qty': 'Qty', });
lyr_CetakSawahRakyat_4.set('fieldAliases', {'Id': 'Id', 'Kabupaten': 'Kabupaten', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Poktan': 'Poktan', 'Ketua_Pok': 'Ketua_Pok', 'Luas': 'Luas', 'CS': 'CS', });
lyr_SIDCetakSawah_5.set('fieldAliases', {'FID_Talake': 'FID_Talake', 'Id': 'Id', 'Kabupaten': 'Kabupaten', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Kel_Tani': 'Kel_Tani', 'Luas': 'Luas', 'SID': 'SID', });
lyr_SIDOPLASawah_6.set('fieldAliases', {'Id': 'Id', 'Kabupaten': 'Kabupaten', 'Kecamatan': 'Kecamatan', 'Desa': 'Desa', 'Poktan': 'Poktan', 'Ketua_Pok': 'Ketua_Pok', 'Luas': 'Luas', });
lyr_BPPDinasPertanian_7.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Kantor': 'Kantor', 'Koordinato': 'Koordinato', 'No_HP': 'No_HP', });
lyr_KantordanUPTDistanGumas_8.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Kantor': 'Kantor', });
lyr_WilayahKerjaBPP_1.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WKBPP': 'TextEdit', });
lyr_AdministrasiKecamatan_2.set('fieldImages', {'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', });
lyr_Peternakan_3.set('fieldImages', {'Id': 'Range', 'Kabupaten': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Luas': 'TextEdit', 'Ternak': 'TextEdit', 'Pemilik': 'TextEdit', 'Qty': 'TextEdit', });
lyr_CetakSawahRakyat_4.set('fieldImages', {'Id': 'Range', 'Kabupaten': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Poktan': 'TextEdit', 'Ketua_Pok': 'TextEdit', 'Luas': 'TextEdit', 'CS': 'TextEdit', });
lyr_SIDCetakSawah_5.set('fieldImages', {'FID_Talake': 'Range', 'Id': 'Range', 'Kabupaten': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Kel_Tani': 'TextEdit', 'Luas': 'TextEdit', 'SID': 'TextEdit', });
lyr_SIDOPLASawah_6.set('fieldImages', {'Id': 'Range', 'Kabupaten': 'TextEdit', 'Kecamatan': 'TextEdit', 'Desa': 'TextEdit', 'Poktan': 'TextEdit', 'Ketua_Pok': 'TextEdit', 'Luas': 'TextEdit', });
lyr_BPPDinasPertanian_7.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', 'Kantor': 'TextEdit', 'Koordinato': 'TextEdit', 'No_HP': 'TextEdit', });
lyr_KantordanUPTDistanGumas_8.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', 'Kantor': 'TextEdit', });
lyr_WilayahKerjaBPP_1.set('fieldLabels', {'WADMKC': 'no label', 'WADMKK': 'no label', 'WKBPP': 'inline label - always visible', });
lyr_AdministrasiKecamatan_2.set('fieldLabels', {'WADMKC': 'inline label - always visible', 'WADMKK': 'inline label - always visible', });
lyr_Peternakan_3.set('fieldLabels', {'Id': 'no label', 'Kabupaten': 'no label', 'Kecamatan': 'inline label - always visible', 'Desa': 'inline label - always visible', 'Luas': 'inline label - always visible', 'Ternak': 'inline label - always visible', 'Pemilik': 'inline label - always visible', 'Qty': 'inline label - always visible', });
lyr_CetakSawahRakyat_4.set('fieldLabels', {'Id': 'no label', 'Kabupaten': 'no label', 'Kecamatan': 'inline label - always visible', 'Desa': 'inline label - always visible', 'Poktan': 'inline label - always visible', 'Ketua_Pok': 'inline label - always visible', 'Luas': 'inline label - always visible', 'CS': 'inline label - always visible', });
lyr_SIDCetakSawah_5.set('fieldLabels', {'FID_Talake': 'no label', 'Id': 'no label', 'Kabupaten': 'no label', 'Kecamatan': 'inline label - always visible', 'Desa': 'inline label - always visible', 'Kel_Tani': 'inline label - always visible', 'Luas': 'inline label - always visible', 'SID': 'inline label - always visible', });
lyr_SIDOPLASawah_6.set('fieldLabels', {'Id': 'no label', 'Kabupaten': 'no label', 'Kecamatan': 'inline label - always visible', 'Desa': 'inline label - always visible', 'Poktan': 'inline label - always visible', 'Ketua_Pok': 'inline label - always visible', 'Luas': 'inline label - always visible', });
lyr_BPPDinasPertanian_7.set('fieldLabels', {'Id': 'no label', 'Name': 'no label', 'Kantor': 'inline label - always visible', 'Koordinato': 'inline label - always visible', 'No_HP': 'inline label - always visible', });
lyr_KantordanUPTDistanGumas_8.set('fieldLabels', {'Id': 'no label', 'Name': 'inline label - always visible', 'Kantor': 'inline label - always visible', });
lyr_KantordanUPTDistanGumas_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});