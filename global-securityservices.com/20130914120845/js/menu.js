$j.fn.mainmenu = function(){

	$j("#menuContainer a").removeAttr("title");
	$j("#menuContainer li ul").css({display: "none"}); // Opera Fix
	$j("#menuContainer ul ul li:last-child a").addClass("no_border")

	$j("#menuContainer ul > li").hover(function(){
		$j(this).find('ul:first').css({visibility: "visible", display: "none"}).slideDown(400);
		},function(){
		$j(this).find('ul:first').css({visibility: "hidden"});
	});
	
	$j("#menuContainer ul li").hover(function(){
		$j(this).addClass("current-menu-parent");
		},function(){
			$j(this).removeClass("current-menu-parent");
		});
}