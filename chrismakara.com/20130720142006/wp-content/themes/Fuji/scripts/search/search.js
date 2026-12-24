// JavaScript Document

var $searchbx = jQuery.noConflict();
        $searchbx(function() { 
        $searchbx('#s').focus(
			function() {
                // Set it to an empty string
                $searchbx('#s').attr("value","");
				$searchbx('#s').css("color","#333333");
				$searchbx('#s').animate({width:"130px"});
			});
     	$searchbx('#s').blur(
			function() {
                // Set it to an empty string
                $searchbx('#s').attr("value","Find..");
				$searchbx('#s').css("color","#cccccc");
				$searchbx('#s').animate({width:"50px"});
        });
  });
