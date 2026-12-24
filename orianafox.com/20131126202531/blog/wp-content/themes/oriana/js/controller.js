/**
* @author JPatel
*/

// HTML Truncator for jQuery
// by Henrik Nyh <http://henrik.nyh.se> 2008-02-28.
// Free to modify and redistribute with credit.

(function($) {

  var trailing_whitespace = true;

  $.fn.truncate = function(options) {

    var opts = $.extend({}, $.fn.truncate.defaults, options);
    
    $(this).each(function() {

      var content_length = $.trim(squeeze($(this).text())).length;
      if (content_length <= opts.max_length)
        return;  // bail early if not overlong

      var actual_max_length = opts.max_length - opts.more.length - 3;  // 3 for " ()"
      var truncated_node = recursivelyTruncate(this, actual_max_length);
      var full_node = $(this).hide();

      truncated_node.insertAfter(full_node);
      
      findNodeForMore(truncated_node).append(' (<a href="#show more content">'+opts.more+'</a>&nbsp;)');
      findNodeForLess(full_node).append(' (<a href="#show less content">'+opts.less+'</a>&nbsp;)');
      
      truncated_node.find('a:last').click(function() {
        truncated_node.hide(); full_node.show(); return false;
      });
      full_node.find('a:last').click(function() {
        truncated_node.show(); full_node.hide(); return false;
      });

    });
  }

  // Note that the " (…more)" bit counts towards the max length – so a max
  // length of 10 would truncate "1234567890" to "12 (…more)".
  $.fn.truncate.defaults = {
    max_length: 100,
    more: ' Expand',
    less: ' Collapse'
  };

  function recursivelyTruncate(node, max_length) {
    return (node.nodeType == 3) ? truncateText(node, max_length) : truncateNode(node, max_length);
  }

  function truncateNode(node, max_length) {
    var node = $(node);
    var new_node = node.clone().empty();
    var truncatedChild;
    node.contents().each(function() {
      var remaining_length = max_length - new_node.text().length;
      if (remaining_length == 0) return;  // breaks the loop
      truncatedChild = recursivelyTruncate(this, remaining_length);
      if (truncatedChild) new_node.append(truncatedChild);
    });
    return new_node;
  }

  function truncateText(node, max_length) {
    var text = squeeze(node.data);
    if (trailing_whitespace)  // remove initial whitespace if last text
      text = text.replace(/^ /, '');  // node had trailing whitespace.
    trailing_whitespace = !!text.match(/ $/);
    var text = text.slice(0, max_length);
    // Ensure HTML entities are encoded
    // http://debuggable.com/posts/encode-html-entities-with-jquery:480f4dd6-13cc-4ce9-8071-4710cbdd56cb
    text = $('<div/>').text(text).html();
    return text;
  }

  // Collapses a sequence of whitespace into a single space.
  function squeeze(string) {
    return string.replace(/\s+/g, ' ');
  }
  
  // Finds the last, innermost block-level element
  function findNodeForMore(node) {
    var $node = $(node);
    var last_child = $node.children(":last");
    if (!last_child) return node;
    var display = last_child.css('display');
    if (!display || display=='inline') return $node;
    return findNodeForMore(last_child);
  };

  // Finds the last child if it's a p; otherwise the parent
  function findNodeForLess(node) {
    var $node = $(node);
    var last_child = $node.children(":last");
    if (last_child && last_child.is('p')) return last_child;
    return node;
  };

})(jQuery);


$(document).ready(function() {
  //need to prevent this happening on all categories and homepage
  
  //**** POST DISPLAY *****/
  
  //CATEGORY LANDING PAGES
  $('.b-nav.category .posts-container').each(function() {
  
  	var containerMinHeight=150;
  	var contentMinHeight=100;
  	var $post = $("div[id^='post-']", this);
  	
  	
  	$post.each(function(i) {  	
		//console.log("post-number: "+i)
		var linkLocation = $("h2 a",this).attr('href');
		var image = $('.entry-image', this);
		var summary = $('.entry-summary', this);
		var content = $('.entry-content', this);
		var img = $('.entry-image img', this);
		var title = $('.entry-title', this);
		if(img.length>0) {
			if(image.height()+title.height()>containerMinHeight) {
			containerMinHeight=image.height()+title.height();
			}
			contentMinHeight = image.height(); 
			summary.height(contentMinHeight)
		} else {
			if(summary.length>0){
				if(summary.height()>contentMinHeight) {
					contentMinHeight=summary.height();
				}
				if(contentMinHeight+title.height()>containerMinHeight) {
				containerMinHeight=summary.height()+title.height();
				}
				summary.height(contentMinHeight);
				
			} 
		
		}
		if(typeof linkLocation != 'undefined') {
			//console.log("How Many Time" + i)
			$(this).wrap("<a href="+linkLocation+" class='toggleEntry'></a>");
			OffSet = (img.length>0)?image.offset():title.offset();
		}
		//console.log(OffSet.top)
		if(summary.length>0 && img.length>0) {
			summary.offset({ top: OffSet.top, left: OffSet.left})
			summary.css('display','none');
			
			$('.toggleEntry').css('display','block');
				$('.toggleEntry').mouseover(function (){	
				$('.entry-summary',this).stop(true).fadeTo("fast",0.8);	
		
			});	
			$('.toggleEntry').mouseout(function() {
				$('.entry-summary',this).stop(true).fadeTo("fast",0);
			});
			
		
		} else {
			if(summary.length>0) {
				summary.offset({top:OffSet.top+20, left:OffSet.left})
			}
		}
		$("p a",summary).remove(); 
		
		
  	
  	});
	$post.height(containerMinHeight);
  	
  });
    // ********** GALLERY DISPLAY *********/
   $('.format-gallery').each(function() {
   	$('.post-image-main', this).remove();
   });
  // IMAGE GALLERY FUNCTIONALITY  
  $('#container.imageGallery').each(function() {
	$('.post-image-main', this).remove();
    
    //removes navs added in the mark up that aren't required temporary hack as the DB is full of these.
    $('.nav', this).remove();
	//$('.entry-content',this).wrapInner("<div class='textContent'></div>");  
  	//$('.entry-content',this).append("<div class='gallery-images'><div class='video-container'></div></div>");
  	$('.entry-content',this).append("<div class='gallery-thumbs' id='thumbviewer'><div class='belt'></div></div>");
  	//var header = $('h1').clone();
  	//$('h1').remove();
  	//$('.textContent').prepend(header)
  	//var images = $('.entry-content .gallery-images .video-container', this);
  	var imageThumbs = $('.gallery-thumbs div', this);
  	
  	if($('.entry-content img[class!="featuredImage"]', this).length>0) {
  		$('.entry-content img[class!="featuredImage"]', this).each(function() {
  			if($(this).parents("div[id^='attachment_']").length>0) {
  		
  				imgThumbTemp = $(this).parents("div[id^='attachment_']").detach();
  				imageThumbs.append(imgThumbTemp);
  			} else {
  				if($(this).parent('a').length>0) {
  					rn = Math.floor(Math.random()*1100202)
  					$(this).parent('a').wrap("<div id='attachment_"+rn+"'></div>")
  					$(this).parent('a').parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgThumbTemp = $(this).parent('a').parent("div[id^='attachment_']").detach();
  					imageThumbs.append(imgThumbTemp);
  				} else {
  					rn = Math.floor(Math.random()*1100292)
  					$(this).wrap("<div id='attachment_"+rn+"'></div>");
  						$(this).parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgThumbTemp = $(this).parent("div[id^='attachment_']").detach();
  					imageThumbs.append(imgThumbTemp);
  				}
  			}
  			
  			
  		});
  		
  		
		$(".wp-caption-text").width(300);
  	}
  	
  	
  	$(function() {
      	//$('.textContent').truncate({max_length: 500});
      	//thumbsContent = $('.gallery-thumbs').detach();
      	//$('.textContent').append(thumbsContent);
		$(".gallery-thumbs").css({"visibility":"hidden"});
		$(window).load(function() {
			stepcarousel.initialize({
				id:'thumbviewer',
				margin:25,
				bgcolor:"transparent",
				panelbg:"transparent",
				panelWidth:265,
				width:900,
				step:3,
				belt:"belt",
				panel:"panel",
				height:265/4*3,
				imgborder:15,
				showCaption:true
			});
			$(".gallery-thumbs").css({"visibility":"visible"});
		});
    });
    $(".gallery-images div[id^='attachment_']").not(".gallery-images .gallery-thumbs div[id^='attachment_']").css({width:'520px',padding:'4px 0px 4px 0px'});
  	$(".gallery-images div[id^='attachment_'] img").css({border:'none'})
  	$(".gallery-images .gallery-thumbs div[id^='attachment_']").css({width:'auto',padding:'0px 0px 0px 0px'});
  		
  });  
  // VIDEO GALLERY FUNCTIONALITY  
  $('#container.gallery-video').each(function() {
	$('.post-image-main', this).remove();
    $(".entry-content").addClass("ajaxLoading");
    //removes navs added in the mark up that aren't required temporary hack as the DB is full of these.
    $('.nav', this).remove();
	$('.entry-content',this).wrapInner("<div class='textContent'></div>");  
  	$('.entry-content',this).append("<div class='gallery-images'><div class='video-container'></div></div>");
  	$('.gallery-images',this).append("<div class='gallery-thumbs' id='thumbviewer'><div class='belt'></div></div>");
  	var header = $('h1').clone();
  	$('h1').remove();
  	$('.textContent').prepend(header)
  	var images = $('.entry-content .gallery-images .video-container', this);
  	var imageThumbs = $('.gallery-thumbs div', this);
  	
  	if($('.entry-content img[class!="featuredImage"]', this).length>0) {
  		$('.entry-content img[class!="featuredImage"]', this).each(function() {
  			if($(this).parents("div[id^='attachment_']").length>0) {
  		
  				imgThumbTemp = $(this).parents("div[id^='attachment_']").detach();
  				imageThumbs.append(imgThumbTemp);
  			} else {
  				if($(this).parent('a').length>0) {
  					rn = Math.floor(Math.random()*1100202)
  					$(this).parent('a').wrap("<div id='attachment_"+rn+"'></div>")
  					$(this).parent('a').parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgThumbTemp = $(this).parent('a').parent("div[id^='attachment_']").detach();
  					imageThumbs.append(imgThumbTemp);
  				} else {
  					rn = Math.floor(Math.random()*1100292)
  					$(this).wrap("<div id='attachment_"+rn+"'></div>");
  						$(this).parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgThumbTemp = $(this).parent("div[id^='attachment_']").detach();
  					imageThumbs.append(imgThumbTemp);
  				}
  			}
  			
  			
  		});
  		
  		
		$(".wp-caption-text").width(100);
  	}
  	if($('.entry-content object,.entry-content iframe', this).length>0)  {
  		$('.entry-content object,.entry-content iframe', this).each(function() {
  			if($(this).parents("div[id^='attachment_']").length>0) {
  		
  				imgTemp = $(this).parents("div[id^='attachment_']").detach();
  				images.prepend(imgTemp);
  			} else {
  				if($(this).parent('a').length>0) {
  					rn = Math.floor(Math.random()*1100202)
  					$(this).parent('a').wrap("<div id='attachment_"+rn+"'></div>")
  					$(this).parent('a').parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgTemp = $(this).parent('a').parent("div[id^='attachment_']").detach();
  					images.prepend(imgTemp);
  				} else {
  					rn = Math.floor(Math.random()*1100292)
  					$(this).wrap("<div id='attachment_"+rn+"'></div>");
  						$(this).parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgTemp = $(this).parent("div[id^='attachment_']").detach();
  					images.prepend(imgTemp);
  				}
  			}	
  		});
  		
  		
  	}
  	var ImageNav = $(".video-container div[id^='attachment_']");
  	var currentPage = 0;
  	var numImages = ImageNav.length;
  	//console.log(numImages)
  	ImageNav.not(':first').css('display','none') 
  		//$('.entry-content').height(600)
  	if(numImages>1) {
  		$('.entry-content .gallery-images .video-container').append("<div class='nav'><a href='#' class='prev disabled'>Previous video</a>&nbsp;|&nbsp;<a href='#' class='next'>Next video</a></div>"); 
  		$('.entry-content .gallery-images .nav .next').click(function(e) {
  			e.preventDefault();
  			if(numImages>currentPage+1) {
  				$(ImageNav[currentPage]).stop(true).css('display','none');
  				$('.entry-content .gallery-images .nav .prev').removeClass('disabled');
  				currentPage++;
  			} else {
  				$('.entry-content .gallery-images .nav .next').addClass('disabled');
  				$('.entry-content .gallery-images .nav .prev').removeClass('disabled');
  			}
  			$(ImageNav[currentPage]).stop(true).fadeTo("fast",1);
  			
  			
  		
  		});
  		$('.entry-content .gallery-images .nav .prev').click(function(e) {
  			e.preventDefault();
  			if(currentPage!=0) {
  				$(ImageNav[currentPage]).stop(true).css('display','none');
  				$('.entry-content .gallery-images .nav .prev').removeClass('disabled');
  				currentPage--;
  			} else {
  				$('.entry-content .gallery-images .nav .prev').addClass('disabled');
  				$('.entry-content .gallery-images .nav .next').removeClass('disabled');
  			}
  			$(ImageNav[currentPage]).stop(true).fadeTo("fast",1);
  			
  			 
  		
  		});
	};
  	
  	$(function() {
      	$('.textContent').truncate({max_length: 500});
      	//thumbsContent = $('.gallery-thumbs').detach();
      	//$('.textContent').append(thumbsContent);
		$(".gallery-thumbs").css({"visibility":"hidden"});
		
		$(window).load(function() {
			stepcarousel.initialize({
				id:'thumbviewer',
				margin:25,
				bgcolor:"#000",
				panelbg:"#000",
				panelWidth:100,
				width:520,
				step:3,
				belt:"belt",
				panel:"panel",
				height:100,
				imgborder:0,
				showCaption:false
			});
			$(".gallery-thumbs").css({"visibility":"visible"});
			$(".entry-content").addClass("ajaxComplete");
		});
    });
    $(".gallery-images div[id^='attachment_']").not(".gallery-images .gallery-thumbs div[id^='attachment_']").css({width:'520px',padding:'4px 0px 4px 0px'});
  	$(".gallery-images div[id^='attachment_'] img").css({border:'none'})
  	$(".gallery-images .gallery-thumbs div[id^='attachment_']").css({width:'auto',padding:'0px 0px 0px 0px'});
  		
  });
  $('.gallery-thumbs div[id^="attachment_"]').addClass("panel");
  
  //STANDARD GALLRRTY SHOULDN"T CONTAIN VIDEO
  
  $('#container.gallery').each(function () {
    $('.post-image-main', this).remove();
    $(".entry-content").addClass("ajaxLoading");
    //removes navs added in the mark up that aren't required temporary hack as the DB is full of these.
    $('.nav', this).remove();
  	//*** modify display ****//
  	$('.entry-content',this).wrapInner("<div class='textContent'></div>");
  	$('.entry-content',this).append("<div class='gallery-images'></div>");
  	var header = $('h1').clone();
  	$('h1').remove();
  	$('.textContent').prepend(header)
  	var images = $('.entry-content .gallery-images', this);
  	//images.appendTo($('.entry-content .gallery-images', this));
  	
  	if($('.entry-content img[class!="featuredImage"],.entry-content object,.entry-content iframe', this).length>0)  {
  		$('.entry-content img[class!="featuredImage"],.entry-content object,.entry-content iframe', this).each(function() {
  			if($(this).parents("div[id^='attachment_']").length>0) {
  		
  				imgTemp = $(this).parents("div[id^='attachment_']").detach();
  				images.append(imgTemp);
  			} else {
  				if($(this).parent('a').length>0) {
  					rn = Math.floor(Math.random()*1100202)
  					$(this).parent('a').wrap("<div id='attachment_"+rn+"'></div>")
  					$(this).parent('a').parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgTemp = $(this).parent('a').parent("div[id^='attachment_']").detach();
  					images.append(imgTemp);
  				} else {
  					rn = Math.floor(Math.random()*1100292)
  					$(this).wrap("<div id='attachment_"+rn+"'></div>");
  						$(this).parent("div[id^='attachment_']").addClass('wp-caption alignnone')
  					imgTemp = $(this).parent("div[id^='attachment_']").detach();
  					images.append(imgTemp);
  				}
  			}	
  		});
  		
  		$(".gallery-images div[id^='attachment_']").css({width:'520px',padding:'4px 0px 4px 0px'});
  		$(".gallery-images div[id^='attachment_'] img").css({border:'none'})
  		
  		
  	}
  	
  	
  	var ImageNav = $("div[id^='attachment_']");
  	$(".gallery-images").css({"visibility":"hidden"})
	
	 $(window).load(function() {
		
		
		$('.entry-content .gallery-images img').each(function (i) {
	
			if($(this).width() > $(this).height()) {
				// landscape
				if($(this).width()>500) {
					$(this).width(500);
					$(this).height("auto");
					if($(this).height()>349) {
						$(this).height(349);
						$(this).width("auto")
					}
				}
			} else {
				if($(this).height()>349) {
					$(this).height(349);
					$(this).width("auto");
				}
			}
			//console.log("w"+ $(this).width() + " h"+$(this).height() )
		});
		 $(".entry-content").addClass("ajaxComplete");
		$(".gallery-images").css({"visibility":"visible"})
		
	});
  	if(ImageNav.length>0) {
  		var currentPage = 0;
  		var numImages = ImageNav.length;
  		$(window).load(function() {
		ImageNav.not(':first').css('display','none') 
  		});
		//$('.entry-content').height(600)
  		if(numImages>1) {
  		$('.entry-content .gallery-images').prepend("<div class='nav'><a href='#' class='prev disabled'>Prev</a>&nbsp;|&nbsp;<a href='#' class='next'>Next</a></div>"); 
  		$('.entry-content .gallery-images .nav .next').click(function(e) {
  			e.preventDefault();
  			if(numImages>currentPage+1) {
  				$(ImageNav[currentPage]).stop(true).css('display','none');
  				$('.entry-content .gallery-images .nav .prev').removeClass('disabled');
  				currentPage++;
  			} else {
  				$('.entry-content .gallery-images .nav .next').addClass('disabled');
  				$('.entry-content .gallery-images .nav .prev').removeClass('disabled');
  			}
  			$(ImageNav[currentPage]).stop(true).fadeTo("fast",1);
  			
  			
  		
  		});
  		$('.entry-content .gallery-images .nav .prev').click(function(e) {
  			e.preventDefault();
  			if(currentPage!=0) {
  				$(ImageNav[currentPage]).stop(true).css('display','none');
  				$('.entry-content .gallery-images .nav .prev').removeClass('disabled');
  				currentPage--;
  			} else {
  				$('.entry-content .gallery-images .nav .prev').addClass('disabled');
  				$('.entry-content .gallery-images .nav .next').removeClass('disabled');
  			}
  			$(ImageNav[currentPage]).stop(true).fadeTo("fast",1);
  			
  			 
  		
  		});
		};
	
		
		 $(function() {
      		$('.textContent').truncate({max_length: 500});
    	 });
	
	



  	}
  	
  	
  	
  })
  $('a[href*=".jpg"],a[href*=".gif"],a[href*=".png"]').lightBox();
});