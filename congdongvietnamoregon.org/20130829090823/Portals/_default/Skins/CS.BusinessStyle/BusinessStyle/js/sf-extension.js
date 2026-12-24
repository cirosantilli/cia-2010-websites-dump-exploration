;(function($){
	$(document).ready(function(){
	 if (parseInt(jQuery.browser.version) == 6) {
	
	//---------------------------------------------------------------------- addChildLiHoverClass
	
	  $('.cs-superfish>li').hover(function() {
	    $(this).addClass('evHover');
	   },function() {
	    $(this).removeClass('evHover');
	  });
	 }
	});
})(jQueryCS);