    var map;

    var directionsPanel;

    var directions;

    var gdir;

    var geocoder = null;

    var addressMarker;

    



    var restaurant1 = "Peacock Indian Cuisine";

    var restaurant2 = "Peacock Indian Cafe";

    var address1 = "2798 El Camino Real, Santa Clara, CA 95051";

    var address2 = "2760 Aborn Road, San Jose, CA 95121";

    var address3 = "867 E. El Camino Real, Mountain View, CA 94040";

    var address4 = "39447 Fremont Blvd, Fremont, CA 94538";

    var address5 = "6608 Dublin Blvd, Dublin, CA 94658";
	
	var address6 = "520 Masonic Way, Belmont, CA 94002";
	
	var address7 = "10251 S.De Anza Blvd, Cupertino, CA 95014";
	
	var address8 = "8121 Madison Ave., Unit #G4, Fair Oaks, CA 95628";

	var address9 = "4918 Paseo Padre Pkwy, Fremont, CA 94555";
	
	var address10 = "1870 Prairie City Rd, Suite 500, Folsom, CA 95630";


    var addressArray = new Array(address1,address2,address3,address4,address5,address6,address7,address8,address9,address10);

    

    var restaurant = "";

    var address = "";

    

    function initialize() {

    	loadLocationMap();

    }

 //<![CDATA[

 	function loadLocationMap(){

 		

 		if(document.getElementById("toAddress").value == 1){

        	restaurant = ""+restaurant2;

        }else{

        	restaurant = ""+restaurant1;

        }

 		address = addressArray[document.getElementById("toAddress").value];

 		

 		if (GBrowserIsCompatible()) {

	 		map = new GMap2(document.getElementById("map_canvas"));

		    geocoder = new GClientGeocoder();

		    geocoder.getLocations(address, addToMap);

 		}

 	}

    function addToMap(response){

		place = response.Placemark[0];

    	point = new GLatLng(place.Point.coordinates[1],place.Point.coordinates[0]);

		map.setCenter(point, 13);

    	marker = new GMarker(point);

    	map.addOverlay(marker);

    	marker.openInfoWindowHtml("<b>"+restaurant+"</b><br>"+place.address);

    }



    function getDirections(){

    	address = addressArray[document.getElementById("toAddress").value];

    	

    	if (GBrowserIsCompatible()) {

    		var from = document.getElementById("fromaddress").value;

    		document.getElementById("directions").innerHTML="";

    		map = new GMap2(document.getElementById("map_canvas"));

            gdir = new GDirections(map, document.getElementById("directions"));

            GEvent.addListener(gdir, "load", onGDirectionsLoad);

            GEvent.addListener(gdir, "error", handleErrors);

            setDirections(from, address, "en_US");

    	}

    }

    function setDirections(fromAddress, toAddress, locale) {

        gdir.load("from: " + fromAddress + " to: " + toAddress,{"locale":locale});

    }



    function handleErrors(){

 	   if (gdir.getStatus().code == G_GEO_UNKNOWN_ADDRESS)

 	     alert("No corresponding geographic location could be found for one of the specified addresses. This may be due to the fact that the address is relatively new, or it may be incorrect.\nError code: " + gdir.getStatus().code);

 	   else if (gdir.getStatus().code == G_GEO_SERVER_ERROR)

 	     alert("A geocoding or directions request could not be successfully processed, yet the exact reason for the failure is not known.\n Error code: " + gdir.getStatus().code);

 	   

 	   else if (gdir.getStatus().code == G_GEO_MISSING_QUERY)

 	     alert("The HTTP q parameter was either missing or had no value. For geocoder requests, this means that an empty address was specified as input. For directions requests, this means that no query was specified in the input.\n Error code: " + gdir.getStatus().code);



 	//   else if (gdir.getStatus().code == G_UNAVAILABLE_ADDRESS)  <--- Doc bug... this is either not defined, or Doc is wrong

 	//     alert("The geocode for the given address or the route for the given directions query cannot be returned due to legal or contractual reasons.\n Error code: " + gdir.getStatus().code);

 	     

 	   else if (gdir.getStatus().code == G_GEO_BAD_KEY)

 	     	alert("The given key is either invalid or does not match the domain for which it was given. \n Error code: " + gdir.getStatus().code);



 	   else if (gdir.getStatus().code == G_GEO_BAD_REQUEST)

 	   		alert("A directions request could not be successfully parsed.\n Error code: " + gdir.getStatus().code);

 	    

 	   else alert("An unknown error occurred.");

 	   

 	}



 	function onGDirectionsLoad(){ 

       // Use this function to access information about the latest load() results.

       // e.g. document.getElementById("getStatus").innerHTML = gdir.getStatus().code;

 	}

