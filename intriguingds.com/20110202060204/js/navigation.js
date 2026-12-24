function global_nav(){
$("#global_nav ul").css({display: "none"}); // Opera Fix
$("#global_nav li").hover(function(){
		$(this).find('ul:first').css({visibility: "visible",display: "none"}).show(500);
		},function(){
		$(this).find('ul:first').css({visibility: "hidden"});
		});
}

function parent_highlight(){
//This first function removes the class active from all elements and then adds the class to the element on hover.
$("#global_nav > li > a").hover(
      function () { $(".active").removeClass("active"); $(this).addClass("active"); }, 
      function () {}
    );
	
//This action is set on sub lists of the global nav. It removes the class active from all elements on hover OUT. 
$("#global_nav ul").hover(
      function () {}, 
      function () { $(".active").removeClass("active"); }
    );
		
//This action is set on the header area. It removes the class active from all elements on hover. This is needed to clear the nav when someone rolls off it.
$("#header").hover(
      function () { $(".active").removeClass("active");}, 
      function () {}
    );

//This action is set on the header area. It removes the class active from all elements on hover. This is needed to clear the nav when someone rolls off it.
$(".parentlist > a").hover(
      function () { $(this).addClass("parentlisthover"); }, 
      function () { $(this).removeClass("parentlisthover"); }
    );			
}
		
$(document).ready(function(){
		global_nav();
		parent_highlight();
	}
);



