
var MapObj = new Object();

MapObj.map=null;
MapObj.LatLng=null;
MapObj.latitude=51.5080;
MapObj.longitude=-0.1248;
MapObj.Venue_Name=null;
MapObj.Venue_Address=null;
MapObj.Init = function (){
			MapObj.LatLng =	new GLatLng(MapObj.latitude, MapObj.longitude);
			MapObj.Marker = new GMarker(MapObj.LatLng)
			
			MapObj.map = new GMap2($("map"));
			MapObj.map.addControl(new GLargeMapControl());
			MapObj.map.addControl(new GScaleControl());
			MapObj.map.addControl(new GMapTypeControl());
			MapObj.map.setCenter(MapObj.LatLng, 15);
			MapObj.map.addOverlay(MapObj.Marker);
			MapObj.Marker.openInfoWindowHtml('<span style="font-family: "Trebuchet MS", verdana, sans-serif"><b>'+ MapObj.Venue_Name+'</b><br><small>'+MapObj.Venue_Address+'</small></span>');
			MapObj.Marker.bindInfoWindowHtml('<span style="font-family: "Trebuchet MS", verdana, sans-serif"><b>'+ MapObj.Venue_Name+'</b><br><small>'+MapObj.Venue_Address+'</small></span>');
}