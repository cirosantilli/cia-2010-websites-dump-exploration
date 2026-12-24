// JavaScript Document

function initialize() {
	var centerPos01 = new google.maps.LatLng(35.66968,139.707199);
	var mapOptions = {
  zoom : 17 ,
  center : centerPos01,
  mapTypeId: google.maps.MapTypeId.ROADMAP,
  mapTypeControl : true,
	mapTypeControlOptions : {
    style : google.maps.MapTypeControlStyle.DROPDOWN_MENU
  },
  scaleControl : true,
  navigationControl : true
	};
	var map = new google.maps.Map(document.getElementById("map_canvas_01"), mapOptions);
	var markerOptions = {
	position : centerPos01,
	map : map,
	title : "CHAPTER原宿"
	};
	var marker = new google.maps.Marker(markerOptions);
	
	var centerPos02 = new google.maps.LatLng(35.661672,139.701089);
	var mapOptions = {
  zoom : 17 ,
  center : centerPos02,
  mapTypeId: google.maps.MapTypeId.ROADMAP,
  mapTypeControl : true,
	mapTypeControlOptions : {
    style : google.maps.MapTypeControlStyle.DROPDOWN_MENU
  },
  scaleControl : true,
  navigationControl : true
	};
	var map = new google.maps.Map(document.getElementById("map_canvas_02"), mapOptions);
	var markerOptions = {
	position : centerPos02,
	map : map,
	title : "CHAPTER渋谷LUMINE MAN"
	};
	var marker = new google.maps.Marker(markerOptions);

	var centerPos03 = new google.maps.LatLng(35.665205,139.702642);
	var mapOptions = {
  zoom : 17 ,
  center : centerPos03,
  mapTypeId: google.maps.MapTypeId.ROADMAP,
  mapTypeControl : true,
	mapTypeControlOptions : {
    style : google.maps.MapTypeControlStyle.DROPDOWN_MENU
  },
  scaleControl : true,
  navigationControl : true
	};
	var map = new google.maps.Map(document.getElementById("map_canvas_03"), mapOptions);
	var markerOptions = {
	position : centerPos03,
	map : map,
	title : "CHAPTER明治通り"
	};
	var marker = new google.maps.Marker(markerOptions);

	var centerPos04 = new google.maps.LatLng(35.691374,139.701086);
	var mapOptions = {
  zoom : 17 ,
  center : centerPos04,
  mapTypeId: google.maps.MapTypeId.ROADMAP,
  mapTypeControl : true,
	mapTypeControlOptions : {
    style : google.maps.MapTypeControlStyle.DROPDOWN_MENU
  },
  scaleControl : true,
  navigationControl : true
	};
	var map = new google.maps.Map(document.getElementById("map_canvas_04"), mapOptions);
	var markerOptions = {
	position : centerPos04,
	map : map,
	title : "CHAPTER新宿 LUMINE EST"
	};
	var marker = new google.maps.Marker(markerOptions);

}
	window.onload = initialize;
	