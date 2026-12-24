// DFS Javascript Document

// Vaughn D. Taylor
// ------------------------------------

// Div Switcher

function flipActive(active,inactive) {
	if (document.getElementById) {
		document.getElementById(active).style.borderBottom = "1px solid #E1EFE2";
		document.getElementById(inactive).style.borderBottom = "none";
	}
}
function flipModule(show,hide) {
	if (document.getElementById) {
		document.getElementById(hide).style.display = "none";
		document.getElementById(show).style.display = "block";
	}
}

// Page fade

$(document).ready(function() {
	//$('.bannerSub').fadeIn(1000);
	//$('.conciergeButton').fadeIn(1000);
});

// sIRF

if(typeof sIFR == "function"){

// This is the preferred "named argument" syntax

    var ch2Headers = named({ 
        sFlashSrc:"/sites/all/themes/globalheart/swf/helvetica55Roman.swf", 
        sColor:"#ffffff", 
        sLinkColor:"#667a81", 
        sBgColor:"#000000", 
        sHoverColor:"#6b3e2e", 
        sWmode:"transparent" 
	});
	var ch3Headers = named({ 
        sFlashSrc:"/sites/all/themes/globalheart/swf/helvetica55Roman.swf", 
        sColor:"#92bae8", 
        sLinkColor:"#667a81", 
        sBgColor:"#000000", 
        sHoverColor:"#6b3e2e", 
        sWmode:"transparent" 
	});
	var cHh2Headers = named({ 
        sFlashSrc:"/sites/all/themes/globalheart/swf/helvetica55Roman.swf", 
        sColor:"#ffffff", 
        sLinkColor:"#667a81", 
        sBgColor:"#000000", 
        sHoverColor:"#6b3e2e", 
        sWmode:"transparent" 
	});
    var bCSh2Headers = named({ 
        sFlashSrc:"/sites/all/themes/globalheart/swf/helvetica55Roman.swf", 
        sColor:"#ffffff", 
        sLinkColor:"#667a81", 
        sBgColor:"#000000", 
        sHoverColor:"#6b3e2e", 
        sWmode:"transparent"
	});
    sIFR.replaceElement("#content h2", ch2Headers);
	sIFR.replaceElement("#content h3", ch3Headers);
	sIFR.replaceElement("#contentHome h2", cHh2Headers);
    sIFR.replaceElement(".bannerContentSub h2", bCSh2Headers);
};

// Count down until election 2008

today  = new Date();
todayEpoch  = today.getTime();

target = new Date("4 November, 2008"); 
targetEpoch = target.getTime();

daysLeft = Math.floor(((targetEpoch - todayEpoch) / (60*60*24)) / 1000);