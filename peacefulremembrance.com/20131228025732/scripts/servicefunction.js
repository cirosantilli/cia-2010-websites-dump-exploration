var req0;
var req1;

var searchbutton1;
var searchbutton2;
var leftscreen;
var centerscreen;
var rightscreen;
var endurl;

var form1;

var map2;
var geocoder;
var long1;
var lat1;

function chgscreens1()
{
	jumptotop();
	centerscreen.innerHTML = '';
	rightscreen.innerHTML = '';

	if(form1.providers.length != 0) 
	{
		for (i = 0; i < form1.providers.length; i++) 
		{	
			var thisitem = form1.providers[i].value;
			var thisitem2 = form1.providers[i].checked;
			if ( thisitem=='FDIR' ) 
			{
				form1.FDIR.value=thisitem2;
      		}
			if( thisitem=='FLOR' )
			{
				form1.FLOR.value=thisitem2;
			}
			if( thisitem=='CEM' )
			{
				form1.CEM.value=thisitem2;
			}
			if( thisitem=='MEM' )
			{
				form1.MEM.value=thisitem2;
			}
			if( thisitem=='BSG' )
			{
				form1.BSG.value=thisitem2;
			}
			if( thisitem=='REST' )
			{
				form1.REST.value=thisitem2;
			}
   		}
	}
	var fund1 = form1.FDIR.value;
	var flor1 = form1.FLOR.value;
	var cem1 = form1.CEM.value;
	var mem1 = form1.MEM.value;
	var ber1 = form1.BSG.value;
	var rest1 = form1.REST.value;
	
	var name1 = form1.NAME.value;
	var city1 = form1.CITY.value;
	var state1 = form1.ST.value;
	var county1 = form1.COUNTY.value;
	var zip1 = form1.ZIP.value;
	
	endurl = "&FDIR="+fund1+"&FLOR="+flor1+"&CEM="+cem1+"&MEM="+mem1+"&BSG="+ber1+"&REST="+rest1+"&NAME="+name1+"&CITY="+city1+"&ST="+state1+"&COUNTY="+county1+"&ZIP="+zip1;
	upcheck1();	
}

function upcheck1()
{
	var url = 'obituaryservicerequest132?rand=' + Math.random() + endurl;
	req0.open("GET", url, true);
	req0.onreadystatechange = statback1;
	req0.send(null);
}

function statback1()
{
	if ( req0.readyState == 4)
	{
		if ( req0.status == 200)
		{
			
			var message = req0.responseText;
			
			var output = '';
			
			if(message!='DONE')
			{
				var splitter = message.split('!!--!!');
				
				
				centerscreen.innerHTML = splitter[0];
				rightscreen.innerHTML = splitter[1];
			}
			else
			{
			}
		}
	}
}

//////////////////////
//////////////////////

function chgscreens2()
{
	jumptotop();
	centerscreen.innerHTML = '';
	rightscreen.innerHTML = '';
	endurl = '';
	if(form1.providers.length != 0) 
	{
		for (i = 0; i < form1.providers.length; i++) 
		{
			//document.write("HERE NOW");			
			var thisitem = form1.providers[i].value;
			var thisitem2 = form1.providers[i].checked;
			if ( thisitem=='FDIR' ) 
			{
				form1.FDIR.value=thisitem2;
      		}
			if( thisitem=='FLOR' )
			{
				form1.FLOR.value=thisitem2;
			}
			if( thisitem=='CEM' )
			{
				form1.CEM.value=thisitem2;
			}
			if( thisitem=='MEM' )
			{
				form1.MEM.value=thisitem2;
			}
			if( thisitem=='BSG' )
			{
				form1.BSG.value=thisitem2;
			}
			if( thisitem=='REST' )
			{
				form1.REST.value=thisitem2;
			}
   		}
	}
	var fund1 = form1.FDIR.value;
	var flor1 = form1.FLOR.value;
	var cem1 = form1.CEM.value;
	var mem1 = form1.MEM.value;
	var ber1 = form1.BSG.value;
	var rest1 = form1.REST.value;
	
	var milesfrom = form1.DIST.value;
	var address = form1.address1.value;
	
	//showAddress();
	
	endurl = "&FDIR="+fund1+"&FLOR="+flor1+"&CEM="+cem1+"&MEM="+mem1+"&BSG="+ber1+"&REST="+rest1+"&MI="+milesfrom+"&ADDR="+address+"&long1="+long1+"&lat1="+lat1;
	
	upcheck2();
}

function upcheck2()
{
	var url = 'obituaryservicerequest232?rand=' + Math.random() + endurl;
	req1.open("GET", url, true);
	req1.onreadystatechange = statback2;
	req1.send(null);
}


function statback2()
{
	if ( req1.readyState == 4)
	{
		if ( req1.status == 200)
		{
			
			var message = req1.responseText;
			
			var output = '';
			
			if(message!='DONE')
			{
				var splitter = message.split('!!--!!');
				
				
				centerscreen.innerHTML = splitter[0];
				rightscreen.innerHTML = splitter[1];	

			}
			else
			{
			}
		}
	}
}



function showAddress() 
{
	var address = form1.address1.value;
	if (geocoder) 
	{
    	geocoder.getLocations(address, writeinfo1);
    }
}
function writeinfo1(response)
{
	lat1='no';
	long1='no';
	if(response.Placemark!=null && response.Placemark!='undefined')
	{
		var place = response.Placemark[0];
		lat1 = place.Point.coordinates[1];
		long1 = place.Point.coordinates[0];
	}
	else
	{
		lat1='no';
		long1='no';
	}
}


function opensite( carsite )
{
 	window.open( carsite );	
}
function jumptotop()
{
	window.scrollTo(0,0);  	
}

function startup()
{
	form1 = document.getElementById("form1");

	searchbutton1 = document.getElementById("thesearchbutton1");
	searchbutton1.onclick = chgscreens1;
	
	searchbutton2 = document.getElementById("thesearchbutton2");
	searchbutton2.onclick = chgscreens2;
	
	leftscreen = document.getElementById("leftscreen");
	centerscreen = document.getElementById("centerscreen");
	rightscreen = document.getElementById("rightscreen");
	
	if (window.XMLHttpRequest)	
	{
		req0 = new XMLHttpRequest();
	}
	else if (window.ActiveXObject)
	{
		req0 = new ActiveXObject("Microsoft.XMLHTTP");
	}
	if (window.XMLHttpRequest)	
	{
		req1 = new XMLHttpRequest();
	}
	else if (window.ActiveXObject)
	{
		req1 = new ActiveXObject("Microsoft.XMLHTTP");
	}
	
	if (GBrowserIsCompatible()) 
	{
        map2 = new GMap2(document.getElementById("leftscreen"));
        geocoder = new GClientGeocoder();
    } 
	
	endurl = '';
	long1 = '';
	lat1 = '';
}

function moverx(rt)
{
	rt.setAttribute("class", "button2");
}
function moutx(rt)
{
	rt.setAttribute("class", "button1");
}

window.onload=startup;