var myScroll=8;
resizeCarousel();
jQuery(document).ready(function() {													
    jQuery('#mycarousel').jcarousel({
		scroll: myScroll,
		initCallback: resizeCarousel
	});	
});


function resizeCarousel(carousel) {
	var idealWindowWidth=1255;
	var newWindowWidth = $(window).width();
	var idealCarWidth=750;
	var oricarWidth=Math.floor((newWindowWidth/idealWindowWidth)*idealCarWidth);
	var carWidth = oricarWidth-((idealCarWidth - oricarWidth)/12)
	carWidth=carWidth-(carWidth % 93.75);
	myScroll = carWidth/93.75;
	$(".jcarousel-clip-horizontal").css("width",carWidth);
	$("#mycarousel").jcarousel({scroll : myScroll}); 
//	var myNewScroll=Math.floor(((carWidth-150)/75));
	/*
	if (myScroll != myNewScroll){
		$("#mycarousel").jcarousel({scroll : myNewScroll}); 
		myScroll=myNewScroll;
		alert(myScroll);
	}	
	*/
//	alert('newWindowWidth =' + newWindowWidth + ' and carWidth=' + carWidth);

};

var resizeTimer = null;
$(window).bind('resize', function() {
if (resizeTimer) clearTimeout(resizeTimer);
	resizeTimer = setTimeout(resizeCarousel, 100);
});