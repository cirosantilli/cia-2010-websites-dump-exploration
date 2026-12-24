// JavaScript Document

var $submenu = jQuery.noConflict();

$submenu(function(){	
	$submenu('#nav-primary ul li').hover(
		function () {
			//show its submenu
			$submenu('ul', this).slideDown(200);

		}, 
		function () {
			//hide its submenu
			$submenu('ul', this).slideUp(200);			
		}
	);
	
		$submenu('.widget_nav_menu ul li').hover(
		function () {
			//show its submenu
			$submenu('ul', this).slideDown(200);

		}, 
		function () {
			//hide its submenu
			$submenu('ul', this).slideUp(200);			
		}
	);
	
});


var $submenusec = jQuery.noConflict();

$submenusec(function(){	
	$submenusec('#nav-secondary ul li').hover(
		function () {
			//show its submenu
			$submenusec('ul', this).slideDown(200);

		}, 
		function () {
			//hide its submenu
			$submenusec('ul', this).slideUp(200);			
		}
	);
});
