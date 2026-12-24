var hoverInterval;

function scrollup() {
var top_amount = parseInt($('#news_feed').css('top'), 10);;
var scroll_amount=parseInt("10");
var parent_height=$("#news_feed_wrapper").height();
var list_height=$("#news_feed").height();
var intended_css_top=parseInt("0");
	if(top_amount === parseInt("10"))
	{
		//top_amount should be a negative number in this case
	}
	else{
		top_amount = top_amount+scroll_amount;
		if(top_amount>intended_css_top)
		{
			top_amount = intended_css_top;
		}
		$("#news_feed").css("top", top_amount);
	}

}
function scrolldown() {
var top_amount = parseInt($('#news_feed').css('top'), 10);
var scroll_amount=parseInt("10");
var parent_height=$("#news_feed_wrapper").height();
var list_height=$("#news_feed").height();

	if(top_amount<=parseInt(0-(list_height-parent_height)))
	{
		//top_amount should be a negative number in this case
	}
	else{
		if((list_height+top_amount-parent_height)<scroll_amount)
		{
			scroll_amount = list_height+top_amount-parent_height;
		}
		top_amount = top_amount-scroll_amount;
		$("#news_feed").css("top", top_amount);
	}
}

function global_nav(){
$("#global_nav li").hover(function(){
		$(this).find('ul:first').css({visibility: "visible",display: "none"}).show(400);
		},function(){
		$(this).find('ul:first').css({visibility: "hidden"});
		});
}

function parent_highlight(){
//This first function removes the class active from all elements and then adds the class to the element on hover.
$("#global_nav > li > a").hover(
      function () { $("#global_nav .active").removeClass("active"); $(this).addClass("active"); }, 
      function () {}
    );
	
//This action is set on sub lists of the global nav. It removes the class active from all elements on hover OUT. 
$("#global_nav ul").hover(
      function () {}, 
      function () { $("#global_nav .active").removeClass("active"); }
    );
		
//This action is set on the header area. It removes the class active from all elements on hover. This is needed to clear the nav when someone rolls off it.
$("#header").hover(
      function () { $("#global_nav .active").removeClass("active");}, 
      function () {}
    );
		
}
function tabs(){
	$href_string=window.location.hash;
	if ($($href_string).length ) {
	$($href_string).addClass('selected');
	$("#tabs_navigation a[href="+$href_string+"]").addClass('selected');
	}
	else{
	$('#tabs div:first').addClass('selected');
	$('#tabs_navigation li a:first').addClass('selected');
	}
	$('#tabs_navigation li a').click(function(event) {
		event.preventDefault();
		var $temp_href=$(this).attr('href').substr(1);
		$('#tabs div.selected').removeClass('selected');
		$('#tabs_navigation a.selected').removeClass('selected');
		$("#" + $temp_href).addClass('selected');
		$(this).addClass('selected');
		});
}
function expandable_divs(){
	//$('#tabs .expandable_heading').apppend('<span>+</span>');
	$('#tabs .expandable_heading').append('<span title="Click to Expand">+</span>');	
	$('#tabs .expandable_heading').click(function(event) {
		$(this).next('.expandable_div').toggle();
		if($(this).hasClass('open'))
		{
		$(this).find('span').replaceWith('<span title="Click to Expand">+</span>');
		}
		else{
		$(this).find('span').replaceWith('<span title="Click to Collapse">-</span>').removeClass("open");	
		$(this).addClass("open")
		}
		//$(this).next('.expandable_div').toggle("slow");
	});
}
$(document).ready(function(){
		$("body").addClass("js");
		tabs();
		global_nav();
		parent_highlight();
		expandable_divs();
		
		list_height = $("#news_feed").height();
		parent_height = $("#news_feed_wrapper").height();

		$("#scroll_up").hover(
        	function() {
	            hoverInterval = setInterval(scrollup, 100);
    	    },
        	function() {
	            clearInterval(hoverInterval);
    	    }
	    );
		$("#scroll_down").hover(
        	function() {
	            hoverInterval = setInterval(scrolldown, 100);
    	    },
        	function() {
	            clearInterval(hoverInterval);
    	    }
	    );

	});