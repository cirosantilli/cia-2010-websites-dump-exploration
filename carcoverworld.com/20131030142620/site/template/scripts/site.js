/**
 * Equal Heights Plugin
 * Copyright (c) 2008 Rob Glazebrook (cssnewbie.com)
 * Usage: $(object).equalHeights([minHeight], [maxHeight]);
 * Example 1: $(".cols").equalHeights(); Sets all columns to the same height.
 * Example 2: $(".cols").equalHeights(400); Sets all cols to at least 400px tall.
 * Example 3: $(".cols").equalHeights(100,300); Cols are at least 100 but no more than 300 pixels tall. Elements with too much content will gain a scrollbar.
*/
(function($) 
{
	$.fn.equalHeights = function(minHeight, maxHeight) 
	{
		tallest = (minHeight) ? minHeight : 0;
		this.each(function() 
		{
			if($(this).height() > tallest) 
			{
				tallest = $(this).height();
			}
		});
		
		if((maxHeight) && tallest > maxHeight) tallest = maxHeight;
		
		return this.each(function() 
		{
			$(this).height(tallest).css("overflow","visible");
		});
	}
})(jQuery);

/*
###########################################
## Get Fitment Information
###########################################
*/
function getFitment(params)
{
	$('#fitments').load("/site/?command=epimGetPage&modulePage=itemFitmentList&ajax=1&ajdt=1"+params);
	$('#fitments').load(function()
	{
		$('#fitments .itemFitmentList tr:odd').addClass('alternate alternate-odd');
		$('#fitments .itemFitmentList tr:even').addClass('alternate alternate-even');
	});
	//$.colorbox({ href:"/site/?command=epimGetPage&modulePage=itemFitmentList&ajax=1&ajdt=1"+params, width:800, height:600 });
}


/*
###########################################
## Get Page Functions
###########################################
*/
var basePage = '';
var url = "/site/?";
var type = "POST";
function getPage(params,div,func)
{
	if(params.indexOf("callHandle") === -1)
	{
		params += '&ajax=1&ajdt=1';
	}
	if(div == 'NEW')
	{
		window.open(url+params);
	}
	else
	{
		$.ajax
		({
			type: type,
			url: url,
			data: params,
			async: true,
			success: function(data)
			{
				if(div == 'COLORBOX')
				{
					$.colorbox({href:data});
				}
				if(typeof func != 'undefined')
				{
					window[func](data);
				}
				else
				{
					$('#'+div).html(data);
				}
			}
		});
	}
}

function setLoader(div)
{
	var loading='<br/><br/><center><h2>Loading...</h2><br/><img width="40" src="/site/template/images/loading.gif"/></center>';
	$('#'+div).html(loading);
}

/*
###########################################
## Slideshow Functions
###########################################
*/
function divSlide() 
{
	if($('#slideshow .slide-image.active').length == 0)
	{
		$('#slideshow .slide-image:first').addClass('active');
		var activeRel = $('#slideshow .slide-image.active').attr('rel');
		$('#slide-controls .slide-control[rel='+activeRel+']').addClass('active');
		$('#descriptions .slide-text[rel='+activeRel+']').addClass('active');
	}
	var rel;
	rel = $('#slideshow .slide-image.active').attr('rel');
	rel++;
	if($('#slideshow .slide-image[rel='+rel+']').length == 0)
	{
		rel = 1;
	}

	$last = $('#slideshow .slide-image.active');
	$lastDescription = $('#descriptions #slide-text.active');
	$active = $('#slideshow .slide-image[rel='+rel+']');

	$last.addClass('last').removeClass('active');
	$lastDescription.addClass('last').removeClass('active');

	$('#slide-controls .slide-control[rel='+rel+']').addClass('active');
	$('#slide-controls .slide-control[rel!='+rel+']').removeClass('active');
	$('#descriptions .slide-text[rel='+rel+']').addClass('active');
	$('#descriptions .slide-text[rel!='+rel+']').removeClass('active');
	
	$active.css({opacity : 0.0}).addClass('active').animate({opacity : 1.0}, "slow", function() 
	{
		$last.addClass('last');
		$lastDescription.addClass('last');
	});
	showSlideCount();
}

function slideStart()
{
	if($('#slideshow').length != 0 && $('.slide-image').length > 1)
	{
		showSlideCount();
		return setInterval("divSlide()", 5000);
	}
}

function goToSlide(rel)
{
	if(rel != null && rel != '' && typeof rel !== 'undefined')
	{
		if(rel == 'NEXT')
		{
			rel = $('#slideshow .slide-image.active').attr('rel');
			rel++;
			rel = $('#slideshow .slide-image[rel='+rel+']').length == 0 ? 1 : rel;
		}
		else if(rel == 'PREV')
		{
			rel = $('#slideshow .slide-image.active').attr('rel') == 1 ? $('#slideshow .slide-image').length : $('#slideshow .slide-image.active').attr('rel') - 1;
		}
		$('#slide-controls .slide-control').removeClass('active')
		$('#descriptions .slide-text').removeClass('active');
		$('#slide-controls .slide-control[rel='+rel+']').addClass('active');
		$('#slideshow .slide-image[rel='+rel+']').addClass('active');
		$('#descriptions .slide-text[rel='+rel+']').addClass('active');
		$('#slide-controls .slide-control[rel!='+rel+']').removeClass('active');
		$('#slideshow .slide-image[rel!='+rel+']').removeClass('active');
		$('#descriptions .slide-text[rel!='+rel+']').removeClass('active');
		showSlideCount();
	}
}

function showSlideCount()
{
	var slideCount = $('#slideshow .slide-image').length;
	var activeSlide = $('#slideshow .slide-image.active').length > 0 ? $('#slideshow .slide-image.active').attr('rel') : 0;
	$('#slide-counter').html(activeSlide+' of '+slideCount);
}



/*
###########################################
## PAGE LOAD FUNCTIONS
###########################################
*/
$(document).ready(function()
{
	$('#cart-link-wrapper').hover(function()
	{
		$('#cartLink').toggleClass('active');
	});

	/*
	###########################################
	## Add Classes
	###########################################
	*/
	$('#tabBar li.tab-left:first').addClass('first');
	$('#tabBar li.tab-left:last').addClass('last');
	
	/*
	###########################################
	## Enable custom select boxes
	###########################################
	*/
	/*
	$('select').customSelect({
		wrapWithSpan: false,
		wrapperClass: 'form-select'
	});
	$('#fitmentSearch select').customSelect({
		wrapperClass: 'form-select'
	});
	$('#choose-attributes select').customSelect({
		wrapperClass: 'form-select'
	});
	$('#choose-body select').customSelect({
		wrapperClass: 'form-select'
	});
	*/
	/* $('#fitmentSearchProducts select').customSelect({
		wrapperClass: 'form-select'
	}); */
	
	/*
	###########################################
	## Toggle Left ePIM_Category Navigation
	###########################################
	*/
	$("li.toggle-category a").click(function() 
	{
		$(this).parent("li").toggleClass('inactive');
		$(this).siblings("ul").toggle();
	});

	/*
	###########################################
	## Homepage Slideshow Load
	###########################################
	*/
	if($('#slideshow .slide-image.active').length == 0)
	{
		$('#slideshow .slide-image:first').addClass('active');
		var rel = $('#slideshow .slide-image.active').attr('rel');
		$('#slide-controls .slide-control[rel='+rel+']').addClass('active');
		$('#descriptions .slide-text[rel='+rel+']').addClass('active');
	}

	$('#slide-controls .slide-control:not(#slide-control-pause)').click(function()
	{
//		$('#slide-controls .slide-control').removeClass('active')
//		$('#descriptions .slide-text').removeClass('active');
//		var rel;
//		rel = $(this).attr('rel');
//		$('#slide-controls .slide-control[rel='+rel+']').addClass('active');
//		$('#slideshow .slide-image[rel='+rel+']').addClass('active');
//		$('#descriptions .slide-text[rel='+rel+']').addClass('active');
//		$('#slide-controls .slide-control[rel!='+rel+']').removeClass('active');
//		$('#slideshow .slide-image[rel!='+rel+']').removeClass('active');
//		$('#descriptions .slide-text[rel!='+rel+']').removeClass('active');
//		$(this).addClass('active');
		goToSlide($(this).attr('rel'));
	});
	
	var slideshowID = slideStart();
	
	$('#slide-control-pause').toggle(
		function()
		{
			clearInterval(slideshowID);
			$(this).addClass('paused');
		},
		function()
		{
			slideshowID = slideStart();
			$(this).removeClass('paused');
		}
	);

//	$('#slide-controls').hover(function()
//	{
//		clearInterval(slideshowID);
//	},function()
//	{
//		slideshowID = slideStart();
//	});
	
	
	
	
	/* $('.sub-nav').masonry({
		itemSelector: '.sub-nav-block.subs-listed',
		columnWidth: 300
	}); */
	
	/*
	###########################################
	## Wrap Dropdowns
	###########################################
	*/
	/*
	//Commented because no longer needed for TOO many links UNcomment if needed 
	$('.sub-nav-block.subs-listed ul.sub-sub-nav-block').each(function(i)
	{
		var links = $(this).children('li.sub-sub-nav-item');
		var linkCount = links.length;
		var columnLength = 10;
		
		if(linkCount > columnLength)
		{
			for(var i = 0; i < linkCount; i += columnLength)
			{
				var column = links.slice(i, i + columnLength);
				column.insertBefore($(this)).wrapAll('<ul class="sub-sub-nav-block">');
			}
			$(this).remove();
		}
	});
	*/
	$(".sub-nav-block.subs-listed").equalHeights(150, 370);

	/*
	###########################################
	## Global Navigation "Selected"
	###########################################
	*/
	$('.main-nav-list-item').mouseover(function()
	{
		var $item = $(this);
		var $child = $item.children('ul');
		$('.main-nav-list-item').removeClass('selected');
		$item.addClass('selected');
		$child.show();
	}).mouseout(function()
	{
		var $item = $('.main-nav-list-item.selected');
		var $child = $item.children('ul');
		$('.main-nav-list-item').removeClass('selected');
		$item.removeClass('selected');
		$child.hide();
	});
	
	/*
	###########################################
	## Add Classes
	###########################################
	*/
	$(".alternate:odd").addClass("alternate-odd");
	$(".alternate:even").addClass("alternate-even");
	$('.contactRow:first').addClass('first');
	$(".revealTarget").addClass("hide");
	
	/*
	###########################################
	## Search Form Click
	###########################################
	*/
	$('.search-value').each(function() 
	{
		var default_value = this.value;
		$(this).css({'color':'#898C8C'});
		$(this).focus(function() 
		{
			if(this.value == default_value) 
			{
				this.value = '';
				$(this).css({'color':'#000'});
			}
		});
		$(this).blur(function() 
		{
			if(this.value == '') 
			{
				this.value = default_value;
				$(this).css({'color':'#898C8C'});
			}
		});
	});
		
	/*
	###########################################
	## Equal Heights (uncomment if using)
	###########################################
	*/
	$(".product-block .product-desc").equalHeights();
	$(".product-sub-category .product-sub-category-title").equalHeights();

	/*
	###########################################
	## Show/Hide Gallery Items
	###########################################
	*/
	$("a.revealLink").click(function()
	{
		var $myTarget = $(this).attr("href");

		$($myTarget).children(".galleryBox").children("a").children(".replaceThumb").each(function()
		{
			$(this).attr("src",$(this).attr("title"));
		});

		if ($($myTarget).hasClass("hide"))
		{
			$($myTarget).removeClass("hide");
		}
		else 
		{
			$($myTarget).addClass("hide");
		}
	});

	/*
	###########################################
	## Show all FAQ items
	###########################################
	*/
	$("a.revealer").click(function()
	{
		var $count = 0;
		$(".hide").each(function()
		{
			$count = ($count + 1);
		});
		if ($count > 0)
		{
			$("a.revealer").text("Colapse All");
			$(".hide").removeClass("hide");
		}
		else 
		{
			$("a.revealer").text("Expand All");
			$(".revealTarget").addClass("hide");
		}
	});
	
});

/*
###########################################
## Product Display Cart Quantity Selection
###########################################
*/
function cartQty(itemID, qty)
{
	var link = $('#cartButton_' + itemID).attr('rel');
	$('#cartButton_' + itemID).attr('href', link + '&quantity=' + qty);
}

/*
###########################################
## SCROLLABLE
###########################################
*/
(function(a){a.tools=a.tools||{version:"v1.2.6"},a.tools.scrollable={conf:{activeClass:"active",circular:!1,clonedClass:"cloned",disabledClass:"disabled",easing:"swing",initialIndex:0,item:"> *",items:".items",keyboard:!0,mousewheel:!1,next:".next",prev:".prev",size:1,speed:400,vertical:!1,touch:!0,wheelSpeed:0}};function b(a,b){var c=parseInt(a.css(b),10);if(c)return c;var d=a[0].currentStyle;return d&&d.width&&parseInt(d.width,10)}function c(b,c){var d=a(c);return d.length<2?d:b.parent().find(c)}var d;function e(b,e){var f=this,g=b.add(f),h=b.children(),i=0,j=e.vertical;d||(d=f),h.length>1&&(h=a(e.items,b)),e.size>1&&(e.circular=!1),a.extend(f,{getConf:function(){return e},getIndex:function(){return i},getSize:function(){return f.getItems().size()},getNaviButtons:function(){return n.add(o)},getRoot:function(){return b},getItemWrap:function(){return h},getItems:function(){return h.find(e.item).not("."+e.clonedClass)},move:function(a,b){return f.seekTo(i+a,b)},next:function(a){return f.move(e.size,a)},prev:function(a){return f.move(-e.size,a)},begin:function(a){return f.seekTo(0,a)},end:function(a){return f.seekTo(f.getSize()-1,a)},focus:function(){d=f;return f},addItem:function(b){b=a(b),e.circular?(h.children().last().before(b),h.children().first().replaceWith(b.clone().addClass(e.clonedClass))):(h.append(b),o.removeClass("disabled")),g.trigger("onAddItem",[b]);return f},seekTo:function(b,c,k){b.jquery||(b*=1);if(e.circular&&b===0&&i==-1&&c!==0)return f;if(!e.circular&&b<0||b>f.getSize()||b<-1)return f;var l=b;b.jquery?b=f.getItems().index(b):l=f.getItems().eq(b);var m=a.Event("onBeforeSeek");if(!k){g.trigger(m,[b,c]);if(m.isDefaultPrevented()||!l.length)return f}var n=j?{top:-l.position().top}:{left:-l.position().left};i=b,d=f,c===undefined&&(c=e.speed),h.animate(n,c,e.easing,k||function(){g.trigger("onSeek",[b])});return f}}),a.each(["onBeforeSeek","onSeek","onAddItem"],function(b,c){a.isFunction(e[c])&&a(f).bind(c,e[c]),f[c]=function(b){b&&a(f).bind(c,b);return f}});if(e.circular){var k=f.getItems().slice(-1).clone().prependTo(h),l=f.getItems().eq(1).clone().appendTo(h);k.add(l).addClass(e.clonedClass),f.onBeforeSeek(function(a,b,c){if(!a.isDefaultPrevented()){if(b==-1){f.seekTo(k,c,function(){f.end(0)});return a.preventDefault()}b==f.getSize()&&f.seekTo(l,c,function(){f.begin(0)})}});var m=b.parents().add(b).filter(function(){if(a(this).css("display")==="none")return!0});m.length?(m.show(),f.seekTo(0,0,function(){}),m.hide()):f.seekTo(0,0,function(){})}var n=c(b,e.prev).click(function(a){a.stopPropagation(),f.prev()}),o=c(b,e.next).click(function(a){a.stopPropagation(),f.next()});e.circular||(f.onBeforeSeek(function(a,b){setTimeout(function(){a.isDefaultPrevented()||(n.toggleClass(e.disabledClass,b<=0),o.toggleClass(e.disabledClass,b>=f.getSize()-1))},1)}),e.initialIndex||n.addClass(e.disabledClass)),f.getSize()<2&&n.add(o).addClass(e.disabledClass),e.mousewheel&&a.fn.mousewheel&&b.mousewheel(function(a,b){if(e.mousewheel){f.move(b<0?1:-1,e.wheelSpeed||50);return!1}});if(e.touch){var p={};h[0].ontouchstart=function(a){var b=a.touches[0];p.x=b.clientX,p.y=b.clientY},h[0].ontouchmove=function(a){if(a.touches.length==1&&!h.is(":animated")){var b=a.touches[0],c=p.x-b.clientX,d=p.y-b.clientY;f[j&&d>0||!j&&c>0?"next":"prev"](),a.preventDefault()}}}e.keyboard&&a(document).bind("keydown.scrollable",function(b){if(!(!e.keyboard||b.altKey||b.ctrlKey||b.metaKey||a(b.target).is(":input"))){if(e.keyboard!="static"&&d!=f)return;var c=b.keyCode;if(j&&(c==38||c==40)){f.move(c==38?-1:1);return b.preventDefault()}if(!j&&(c==37||c==39)){f.move(c==37?-1:1);return b.preventDefault()}}}),e.initialIndex&&f.seekTo(e.initialIndex,0,function(){})}a.fn.scrollable=function(b){var c=this.data("scrollable");if(c)return c;b=a.extend({},a.tools.scrollable.conf,b),this.each(function(){c=new e(a(this),b),a(this).data("scrollable",c)});return b.api?c:this}})(jQuery);
