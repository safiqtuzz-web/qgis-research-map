var wms_layers = [];

var format_ne_10m_countries_0 = new ol.format.GeoJSON();
var features_ne_10m_countries_0 = format_ne_10m_countries_0.readFeatures(json_ne_10m_countries_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ne_10m_countries_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ne_10m_countries_0.addFeatures(features_ne_10m_countries_0);
var lyr_ne_10m_countries_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ne_10m_countries_0, 
                style: style_ne_10m_countries_0,
                popuplayertitle: 'ne_10m_countries',
                interactive: true,
                title: '<img src="styles/legend/ne_10m_countries_0.png" /> ne_10m_countries'
            });

        var lyr_World_1 = new ol.layer.Tile({
            'title': 'World',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_DATAINPROGRESSD_modified2POLY2_2 = new ol.format.GeoJSON();
var features_DATAINPROGRESSD_modified2POLY2_2 = format_DATAINPROGRESSD_modified2POLY2_2.readFeatures(json_DATAINPROGRESSD_modified2POLY2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATAINPROGRESSD_modified2POLY2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATAINPROGRESSD_modified2POLY2_2.addFeatures(features_DATAINPROGRESSD_modified2POLY2_2);
var lyr_DATAINPROGRESSD_modified2POLY2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATAINPROGRESSD_modified2POLY2_2, 
                style: style_DATAINPROGRESSD_modified2POLY2_2,
                popuplayertitle: 'DATA IN PROGRESS D_modified2 POLY2',
                interactive: true,
                title: '<img src="styles/legend/DATAINPROGRESSD_modified2POLY2_2.png" /> DATA IN PROGRESS D_modified2 POLY2'
            });

lyr_ne_10m_countries_0.setVisible(true);lyr_World_1.setVisible(true);lyr_DATAINPROGRESSD_modified2POLY2_2.setVisible(true);
var layersList = [lyr_ne_10m_countries_0,lyr_World_1,lyr_DATAINPROGRESSD_modified2POLY2_2];
lyr_ne_10m_countries_0.set('fieldAliases', {'scalerank': 'scalerank', 'featurecla': 'featurecla', 'labelrank': 'labelrank', 'sovereignt': 'sovereignt', 'sov_a3': 'sov_a3', 'adm0_dif': 'adm0_dif', 'level': 'level', 'type': 'type', 'admin': 'admin', 'adm0_a3': 'adm0_a3', 'geou_dif': 'geou_dif', 'geounit': 'geounit', 'gu_a3': 'gu_a3', 'su_dif': 'su_dif', 'subunit': 'subunit', 'su_a3': 'su_a3', 'brk_diff': 'brk_diff', 'name': 'name', 'name_long': 'name_long', 'brk_a3': 'brk_a3', 'brk_name': 'brk_name', 'brk_group': 'brk_group', 'abbrev': 'abbrev', 'postal': 'postal', 'formal_en': 'formal_en', 'formal_fr': 'formal_fr', 'note_adm0': 'note_adm0', 'note_brk': 'note_brk', 'name_sort': 'name_sort', 'name_alt': 'name_alt', 'mapcolor7': 'mapcolor7', 'mapcolor8': 'mapcolor8', 'mapcolor9': 'mapcolor9', 'mapcolor13': 'mapcolor13', 'pop_est': 'pop_est', 'gdp_md_est': 'gdp_md_est', 'pop_year': 'pop_year', 'lastcensus': 'lastcensus', 'gdp_year': 'gdp_year', 'economy': 'economy', 'income_grp': 'income_grp', 'wikipedia': 'wikipedia', 'fips_10': 'fips_10', 'iso_a2': 'iso_a2', 'iso_a3': 'iso_a3', 'iso_n3': 'iso_n3', 'un_a3': 'un_a3', 'wb_a2': 'wb_a2', 'wb_a3': 'wb_a3', 'woe_id': 'woe_id', 'adm0_a3_is': 'adm0_a3_is', 'adm0_a3_us': 'adm0_a3_us', 'adm0_a3_un': 'adm0_a3_un', 'adm0_a3_wb': 'adm0_a3_wb', 'continent': 'continent', 'region_un': 'region_un', 'subregion': 'subregion', 'region_wb': 'region_wb', 'name_len': 'name_len', 'long_len': 'long_len', 'abbrev_len': 'abbrev_len', 'tiny': 'tiny', 'homepart': 'homepart', });
lyr_DATAINPROGRESSD_modified2POLY2_2.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', });
lyr_ne_10m_countries_0.set('fieldImages', {'scalerank': 'Range', 'featurecla': 'TextEdit', 'labelrank': 'TextEdit', 'sovereignt': 'TextEdit', 'sov_a3': 'TextEdit', 'adm0_dif': 'TextEdit', 'level': 'TextEdit', 'type': 'TextEdit', 'admin': 'TextEdit', 'adm0_a3': 'TextEdit', 'geou_dif': 'TextEdit', 'geounit': 'TextEdit', 'gu_a3': 'TextEdit', 'su_dif': 'TextEdit', 'subunit': 'TextEdit', 'su_a3': 'TextEdit', 'brk_diff': 'TextEdit', 'name': 'TextEdit', 'name_long': 'TextEdit', 'brk_a3': 'TextEdit', 'brk_name': 'TextEdit', 'brk_group': 'TextEdit', 'abbrev': 'TextEdit', 'postal': 'TextEdit', 'formal_en': 'TextEdit', 'formal_fr': 'TextEdit', 'note_adm0': 'TextEdit', 'note_brk': 'TextEdit', 'name_sort': 'TextEdit', 'name_alt': 'TextEdit', 'mapcolor7': 'TextEdit', 'mapcolor8': 'TextEdit', 'mapcolor9': 'TextEdit', 'mapcolor13': 'TextEdit', 'pop_est': 'TextEdit', 'gdp_md_est': 'TextEdit', 'pop_year': 'TextEdit', 'lastcensus': 'TextEdit', 'gdp_year': 'TextEdit', 'economy': 'TextEdit', 'income_grp': 'TextEdit', 'wikipedia': 'TextEdit', 'fips_10': 'TextEdit', 'iso_a2': 'TextEdit', 'iso_a3': 'TextEdit', 'iso_n3': 'TextEdit', 'un_a3': 'TextEdit', 'wb_a2': 'TextEdit', 'wb_a3': 'TextEdit', 'woe_id': 'TextEdit', 'adm0_a3_is': 'TextEdit', 'adm0_a3_us': 'TextEdit', 'adm0_a3_un': 'TextEdit', 'adm0_a3_wb': 'TextEdit', 'continent': 'TextEdit', 'region_un': 'TextEdit', 'subregion': 'TextEdit', 'region_wb': 'TextEdit', 'name_len': 'TextEdit', 'long_len': 'TextEdit', 'abbrev_len': 'TextEdit', 'tiny': 'TextEdit', 'homepart': 'TextEdit', });
lyr_DATAINPROGRESSD_modified2POLY2_2.set('fieldImages', {'fid': 'TextEdit', 'Layer': 'TextEdit', 'PaperSpace': 'CheckBox', 'SubClasses': 'TextEdit', 'Linetype': 'TextEdit', 'EntityHandle': 'TextEdit', 'Text': 'TextEdit', });
lyr_ne_10m_countries_0.set('fieldLabels', {'scalerank': 'header label - visible with data', 'featurecla': 'header label - visible with data', 'labelrank': 'header label - visible with data', 'sovereignt': 'inline label - always visible', 'sov_a3': 'no label', 'adm0_dif': 'inline label - always visible', 'level': 'no label', 'type': 'no label', 'admin': 'no label', 'adm0_a3': 'no label', 'geou_dif': 'no label', 'geounit': 'no label', 'gu_a3': 'no label', 'su_dif': 'no label', 'subunit': 'no label', 'su_a3': 'no label', 'brk_diff': 'no label', 'name': 'no label', 'name_long': 'no label', 'brk_a3': 'no label', 'brk_name': 'no label', 'brk_group': 'no label', 'abbrev': 'no label', 'postal': 'no label', 'formal_en': 'no label', 'formal_fr': 'no label', 'note_adm0': 'no label', 'note_brk': 'no label', 'name_sort': 'no label', 'name_alt': 'no label', 'mapcolor7': 'no label', 'mapcolor8': 'no label', 'mapcolor9': 'no label', 'mapcolor13': 'no label', 'pop_est': 'no label', 'gdp_md_est': 'no label', 'pop_year': 'no label', 'lastcensus': 'no label', 'gdp_year': 'no label', 'economy': 'no label', 'income_grp': 'no label', 'wikipedia': 'no label', 'fips_10': 'no label', 'iso_a2': 'no label', 'iso_a3': 'no label', 'iso_n3': 'no label', 'un_a3': 'no label', 'wb_a2': 'no label', 'wb_a3': 'no label', 'woe_id': 'no label', 'adm0_a3_is': 'no label', 'adm0_a3_us': 'no label', 'adm0_a3_un': 'no label', 'adm0_a3_wb': 'no label', 'continent': 'no label', 'region_un': 'no label', 'subregion': 'no label', 'region_wb': 'no label', 'name_len': 'no label', 'long_len': 'no label', 'abbrev_len': 'no label', 'tiny': 'no label', 'homepart': 'no label', });
lyr_DATAINPROGRESSD_modified2POLY2_2.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', });
lyr_DATAINPROGRESSD_modified2POLY2_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});