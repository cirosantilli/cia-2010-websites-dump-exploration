// JavaScript Document

/* -------------------- from easing plugin --------------------------- */
jQuery.easing.easeInOutExpo = function (x, t, b, c, d) {
	if (t==0) return b;
	if (t==d) return b+c;
	if ((t/=d/2) < 1) return c/2 * Math.pow(2, 10 * (t - 1)) + b;
	return c/2 * (-Math.pow(2, -10 * --t) + 2) + b;
};

jQuery.easing.easeOutExpo =function (x, t, b, c, d) {
	return (t==d) ? b+c : c * (-Math.pow(2, -10 * t/d) + 1) + b;
};
/* [end] from easing plugin */
	

var currentSite = 0;
var imgWidth  = 850;
var references = new Array();
var i = 0; 


/*
var references=new Array();
references[0]=new Object;
references[0].name = "Geocaching Malta";
references[0].url = " http://www.geocachingmalta.com";
references[0].desc = "Services performed: Custom CMS, web design, web development, graphic works";
references[0].imagepath = "/newelune/images/portfolio/geocaching.jpg";
*/


// preloads images and when all are preloaded displays them and rmeoves the loader gif
function preloadImage(i) {
if (i== (references.length ) || i>2)
	{
	$('.pimage').animate({"opacity":'1'});
	$('.portfoliocont').removeClass('loader');
	$('.portfoliocont .desc .name').html(references[currentSite].name + " ");	
	//$('.portfoliocont .desc .name').html(references[0].name + " : ");	
	$('.portfoliocont .desc span').html(references[0].desc);
	$('.portfoliocont .launchsite').attr('href', references[0].url);
	//$('.portfoliocont .pimage').attr('alt', references[currentSite].name);	
	
	
	for (i;i<references.length;i++)
		//alert('a');
		$('.imageswrapper').append($('<img class="pimage" />').attr('src', references[i].imagepath).attr('alt', references[i].name)	);
		
	return false;
	}

$('<img class="pimage" />')
		.attr('src', references[i].imagepath)
		.load(function(){
			i++;
			$('.imageswrapper').append($(this).css("opacity","0"));

			preloadImage(i);
		});
}

// sets width for the image container 
function slideShow() {
	$('.imageholder .imageswrapper').css("width", references.length  * imgWidth);
}

$(document).ready(function(){	

$filename = "images/portfolio/portfolio.xml";

$.get($filename, function(xml){ 
//$.get('images/portfolio/portfolio.xml', function(xml){ 
//$.get('images/portfolio/portfolio.xml', function(xml){ 
references = $.xml2json(xml); 
references = references[portfoliotype];
if (references.length > 0)
{
	$('.portfoliocont').addClass('loader');
	
	slideShow();
	preloadImage(0);
}

});



$('.sliders .next').click(function(e){
//alert($('.imageholder .imageswrapper img').length);
currentSite++;
if (currentSite>=references.length)
	currentSite = 0;
e.preventDefault();


$newcoord = - (currentSite * imgWidth);
if (currentSite == references.length)
		{
		return;
		}
$('.imageholder .imageswrapper').animate({"left": $newcoord  + "px"}, 850, 'easeInOutExpo');

$('.sliders .prev').removeClass('nomoreprev');
$('.portfoliocont .desc .name').html(references[currentSite].name + " ");	
//$('.portfoliocont .desc .name').html(references[currentSite].name + " : ");	
$('.portfoliocont .desc span').html(references[currentSite].desc);
$('.portfoliocont .launchsite').attr('href', references[currentSite].url);
//$('.portfoliocont .pimage').attr('alt', references[currentSite].name);
});


$('.sliders .prev').click(function(e){
  	//alert($('.imageholder .imageswrapper img').length);
	e.preventDefault();
	currentSite--;	
	if (currentSite<0)
		{
		currentSite = references.length-1;
		}
	
	$newcoord = -(currentSite * imgWidth);
	
	$('.imageholder .imageswrapper').animate({"left": $newcoord  + "px"}, 850, 'easeOutExpo');
$('.portfoliocont .desc .name').html(references[currentSite].name + " ");		
//$('.portfoliocont .desc .name').html(references[currentSite].name + " : ");	
$('.portfoliocont .desc span').html(references[currentSite].desc);
	$('.portfoliocont .launchsite').attr('href', references[currentSite].url);
	//$('.portfoliocont .pimage').attr('alt', references[currentSite].name);	

	});


});	
