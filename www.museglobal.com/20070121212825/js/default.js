// TELL THE BROWSERS TO REACT TO THE EVENT
if( document.captureEvents ) {
    //non IE
    if( Event.SCROLL ) {
        //NS 4, NS 6+, Mozilla 0.9+
        document.captureEvents( Event.SCROLL );
    }
}

/* this next line tells the browser to detect a scroll
event over the whole document and when it detects it,
it should run the event handler function 'markReposition' */

window.onscroll = markReposition;

// NOW CREATE THE EVENT HANDLER FUNCTION TO PROCESS THE EVENT

function markReposition(e) {
	if(document.markPosition) {
		if(document.markPosition.style){
			document.markPosition.style.position = 'absolute';
			document.markPosition.style.top = getWindowXY()[1] + getScrollXY()[1] - 60;
		}
		if(document.markPosition.position){
			document.markPosition.position = 'absolute';
			document.markPosition.top = getWindowXY()[1] + getScrollXY()[1] - 60;
		}
	}
	return true;
}

function getWindowXY() {
	var myWidth = 0, myHeight = 0;
	if( typeof( window.innerWidth ) == 'number' ) {
		// Non-IE
		myWidth = window.innerWidth;
		myHeight = window.innerHeight;
	} else
		if( document.documentElement && ( document.documentElement.clientWidth || document.documentElement.clientHeight ) ) {
			// IE 6+ in 'standards compliant mode'
			myWidth = document.documentElement.clientWidth;
			myHeight = document.documentElement.clientHeight;
		} else
			if( document.body && ( document.body.clientWidth || document.body.clientHeight ) ) {
				// IE 4 compatible
				myWidth = document.body.clientWidth;
				myHeight = document.body.clientHeight;
			}
	return [ myWidth, myHeight ];
}

function getScrollXY() {
	var scrOfX = 0, scrOfY = 0;
	if( typeof( window.pageYOffset ) == 'number' ) {
		// Netscape compliant
		scrOfY = window.pageYOffset;
		scrOfX = window.pageXOffset;
	} else
		if( document.body && ( document.body.scrollLeft || document.body.scrollTop ) ) {
			// DOM compliant
			scrOfY = document.body.scrollTop;
			scrOfX = document.body.scrollLeft;
		} else
			if( document.documentElement && ( document.documentElement.scrollLeft || document.documentElement.scrollTop ) ) {
				// IE6 standards compliant mode
				scrOfY = document.documentElement.scrollTop;
				scrOfX = document.documentElement.scrollLeft;
			}
	return [ scrOfX, scrOfY ];
}

function hOver(id) {
	if(document.images){
		var imgButton = eval("document." + id);
		imgButton.src = eval(id+"_ON.src");
	}
}

function hOut(id) {
	if(document.images){
		var imgButton = eval("document." + id);
		imgButton.src = eval(id+".src");
	}
}

function putQuotes(quotes){
	if(quotes){
		var quoteLength = quotes.length-1;
		var a = Math.round(Math.random()*quoteLength);
		var quoteIndex = quotes[a];
	}else{
		var quoteLength = 7;
		var quoteIndex = 1+Math.round(Math.random()*quoteLength);
	}
	
	document.write('<img border="0" width="200" alt="" title="" src="../images/quote_'+quoteIndex+'.gif" />');
}

function putPhotos(){
	var splashLength = 7; // The maximum number of photos - 1
	var splashIndex = 1+Math.round(Math.random()*splashLength);
	document.write('<img border="0" hspace="11" width="115" height="88" alt="" title="" src="../images/splash_'+splashIndex+'.gif" />');
}