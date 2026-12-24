/* create tags for older browsers */
document.createElement('header');
document.createElement('footer');
document.createElement('section');
document.createElement('aside');
document.createElement('nav');
document.createElement('article');
document.createElement('hgroup');
document.createElement('figure');
document.createElement('figcaption');
document.createElement('details');

var intervalId;
var xmlhttp;

function refreshContent()
{
  if ( window.XMLHttpRequest ) { // code for IE7+, Firefox, Chrome, Opera, Safari
    xmlhttp=new XMLHttpRequest();
  }
  else { // code for IE6, IE5
    xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
  }
  xmlhttp.onreadystatechange = function() {
    if ( xmlhttp.readyState == 4 && xmlhttp.status == 200 ) {
      document.getElementById( "content" ).innerHTML=xmlhttp.responseText;
    }
  };
  xmlhttp.open( "GET", "refresh?t="+Math.random(), true );
  xmlhttp.send();
}

function isRefreshable() {
  var content = document.getElementById( "content" );
  if( content ) {
	  var divs = content.getElementsByTagName( "div" );
	  for( i=0; i < divs.length; i++ ) {
		  if( divs[i].className.indexOf( "refreshable" ) > -1 ) {
			  return true;
		  }
	  }
	  return false;
  }
}

function initRefresh() {
  if( isRefreshable() ) {
    intervalId = window.setInterval( refreshContent, 15000 );
  }
}

function stopRefresh() {
  xmlhttp.abort();
  xmlhttp = null;
  window.clearInterval( intervalId );
}

window.onload = initRefresh;
window.onbeforeunload = stopRefresh;
