// JavaScript Document


var winW = 630;
if (document.body && document.body.offsetWidth) {
 winW = document.body.offsetWidth;
}
if (document.compatMode=='CSS1Compat' &&
    document.documentElement &&
    document.documentElement.offsetWidth ) {
 winW = document.documentElement.offsetWidth;
}
if (window.innerWidth && window.innerHeight) {
 winW = window.innerWidth;
}




var $slidingmenu = jQuery.noConflict();

$slidingmenu(function(){
					  
	$slidingmenu('#menu-label').click(
		function () {
			
			$slidingmenu('#nav-primary').slideToggle(300);
					
			if (winW < 1020) {
			
			$slidingmenu('#nav-primary').attr("class","none");
			
			}
		});				  

	$slidingmenu('#menu-label').toggle(function(){
			var n="-";
			document.getElementById("menu-label-sign").innerHTML=n;
			document.getElementById("menu-label-sign").id='menu-label-active-sign';
			}, function() {
			var ng="+";
			document.getElementById("menu-label-active-sign").innerHTML=ng;
			document.getElementById("menu-label-active-sign").id='menu-label-sign';
			});
		});
