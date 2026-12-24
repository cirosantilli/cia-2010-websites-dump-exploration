<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en" xml:lang="en">
<head><link rel="stylesheet" href="/admin_bar/admin_bar.css">
<script type="text/javascript" src="http://jqueryjs.googlecode.com/files/jquery-1.3.2.js"></script>
<script type="text/javascript" src="/admin_bar/jquery-ui-1.7.2.custom.min.js" ></script>
<script type="text/javascript" src="/admin_bar/admin_bar.js" ></script>



<script type="text/javascript">
jQuery.noConflict();

var click_count=0;
var click_current=0;
var sortorder = '';
var sortchanges = 0;
var d = new Date();

function open_admin(url) {


    jQuery("#admin_open_popup").modal({ onOpen: function (dialog) {
	dialog.overlay.fadeIn('fast', function () {
		dialog.data.hide();
		dialog.container.fadeIn('fast', function () {
			dialog.data.slideDown('fast');
		});
	});
    }});

    popup2(url, 850, 600,1);

}

function change_image(url,catalogid) {

    var src = "/admin/change_image.asp?redir_front=1&path=products|image1|" + catalogid;
    jQuery.modal('<iframe src="' + src + '" height="510" width="620" style="border:0">', {
        closeHTML: "",
        containerCss: {
            backgroundColor: "#fff",
            borderColor: "#fff",
            padding: 10,
            height: 510,
            padding: 10,
            width: 620,
            overflow: ""
        },
        overlayClose: true
    });



}

function void_click() {
   
}

function apply_installed(templatename,url) {

    jQuery("#applying_template").modal({ onOpen: function (dialog) {
        dialog.overlay.fadeIn('fast', function () {
            dialog.data.hide();
            dialog.container.fadeIn('fast', function () {
                dialog.data.slideDown('fast');
            });
        });
    }
    });

    a = setTimeout("apply('" + templatename + "','"+url+"');", 1000);

}

function apply(templatename,url) {

    jQuery.get("/admin/styles.asp?action=apply&themeSelect=" + templatename + "&style=default.css" + "&d=" + d.getTime(), function (data) {
        jQuery.modal.close();
        var curr_url;
        curr_url = document.URL;
        curr_url = curr_url.replace("#", "");

        if (curr_url.indexOf("open_bar") <= 0) {
            if (curr_url.indexOf("?") <= 0) {
                curr_url = curr_url + "?open_bar=design";
            }
            else {
                curr_url = curr_url + "&open_bar=design";
            }
        }
        window.location = curr_url;
    });

}


function change_theme(url,themename) {
    

//Update Theme Name
jQuery("#theme_name").attr("innerHTML", themename);
//jQuery.get(url + "/admin/styles.asp?action=apply&themeSelect=" + themename + "&style=default.css" + "&d=" + d.getTime());
apply_installed(themename,url)
//
//var url=window.location;
//var curr_url;
 //curr_url = document.URL;
 //window.location = curr_url;

}

jQuery.fn.fadeToggle = function(speed, easing, callback) {
   return this.animate({opacity: 'toggle',height: 'toggle'}, speed, easing, callback);
};

function close_bar() {
if (jQuery.browser.msie) { jQuery(".panel").slideToggle(0); ddsitelogo.keepfixed(); } else { jQuery(".panel").fadeToggle("1000"); }
}

function toggle_section(section_name){jQuery("#"+ section_name).fadeToggle();}

function open_bar(panel)
{
if ((jQuery(".panel").css("display")=="block") || (click_current==panel)){
if(jQuery.browser.msie){jQuery(".panel").slideToggle(0);ddsitelogo.keepfixed();}else{jQuery(".panel").fadeToggle("1000");}

jQuery(this).toggleClass("active");
}

if (click_current!=panel)
{

if (click_current!=0)
{}

jQuery(".panel").load("manage.asp?panel=" + panel + "&pagename=" + escape(window.location) + "&d=" + d.getTime(), function () 
{
if(jQuery.browser.msie){jQuery(".panel").slideToggle(0);ddsitelogo.keepfixed();}else{jQuery(".panel").fadeToggle("1000");}
jQuery(this).toggleClass("active");});
}	

if(jQuery.browser.msie){setTimeout("ddsitelogo.keepfixed();",250)}
click_current=panel;	
return false;	
}

function changemaintable(size)
{jQuery("#maintable").animate( { width:""+size+"" }, { queue:false, duration:1000 } );
jQuery.get("manage.asp?action=setwidth&width=" + escape(size) + "&d=" + d.getTime());
}

function updateoption(optname,optval)
{
    var val;


if (optval==true){val="";}else{val="1";}
jQuery.get("manage.asp?action=do&oname=" + escape(optname) + "&val=" + val + "&d=" + d.getTime());
jQuery.get("manage.asp?action=do&oname=" + escape(optname) + "&val=" + val + "&d=" + d.getTime());
}

</script>
<script type="text/javascript" >
function disabledrag() {

    //jQuery('.column').css("border-style", "none");
    //jQuery('.column').css("border-width", "0px");
    //jQuery('.column').css("background", "");

    jQuery('.dragbox').css("border-style", "none");
    jQuery('.dragbox').css("border-color", "#EEE");
    jQuery('.dragbox').css("border-width", "4px");
    jQuery('.dragbox').css("margin-bottom", "0px");
    jQuery('.column').css("min-width", "0px");

jQuery("#dragimage").attr("src","admin_bar/images/editor_dragdrop-off.png");
jQuery("#drag").attr("OnClick","enabledrag();");

//alert("manage.asp?action=dragndropchanges&" + sortorder + "&d=" + d.getTime())

if (sortchanges > 0) {
    jQuery.get("manage.asp?action=dragndropchanges&" + sortorder + "&d=" + d.getTime());
}

jQuery('.dragbox h2').fadeOut('slow', function() {
      });}


function enabledrag()
{
    if (jQuery("#dragimage").attr("src") == "admin_bar/images/editor_dragdrop-on.png") {
        disabledrag();
        return true;
    }

jQuery("#dragimage").attr("src","admin_bar/images/editor_dragdrop-on.png");
jQuery("#drag").attr("OnClick", "disabledrag();");

//jQuery('.column').css("border-style","dotted");
//jQuery('.column').css("background", "#FCFDE3");
//jQuery('.column').css("min-height", "100%");

jQuery('.dragbox').css("border-style", "dotted");
jQuery('.dragbox').css("border-color", "#EEE");
jQuery('.dragbox').css("border-width", "4px");
jQuery('.dragbox').css("margin-bottom", "10px");
jQuery('.column').css("min-width", "150px");

//jQuery('.column').css("background", "url(/admin_bar/images/dnd-bg.png)");


 jQuery('.dragbox h2').fadeIn('slow', function() {
        // Animation complete
      });
 jQuery('.dragbox span').fadeIn('slow', function () {
     // Animation complete
 });

 jQuery('.dragndrop').fadeIn('slow', function () {
     // Animation complete
 });
 
      jQuery(function () {
          jQuery('.dragbox')
	.each(function () {
	    jQuery(this).hover(function () {
	        jQuery(this).find('h2').addClass('collapse');
	    }, function () {
	        jQuery(this).find('h2').removeClass('collapse');
	    })
		.find('h2').hover(function () {
		    jQuery(this).find('.configure').css('visibility', 'visible');
		}, function () {
		    jQuery(this).find('.configure').css('visibility', 'hidden');
		})
		.click(function () {
		    //jQuery(this).siblings('.dragbox-content').toggle();
		})
		.end()
		.find('.configure').css('visibility', 'hidden');
	});
          jQuery('.column').sortable({
              connectWith: '.column',
              handle: 'h2',
              cursor: 'move',
              placeholder: 'placeholder',
              forcePlaceholderSize: true,
              forceHelperSize: true,
              opacity: 0.4,
              stop: function (event, ui) {
                  jQuery(ui.item).find('h2').click();
                  sortorder = '';
                  sortchanges++;
                  jQuery('.column').each(function () {
                      var itemorder = jQuery(this).sortable('toArray');
                      var columnId = jQuery(this).attr('id');
                      sortorder += columnId + '=' + itemorder.toString() + '&';
                  });
                  //alert('SortOrder: '+sortorder);
                  /*Pass sortorder variable to server using ajax to save state*/
              }
          })
	.disableSelection();
      });

}
</script>


	<meta http-equiv="Conten/t-Type" content="text/html;charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
	
	<link rel="StyleSheet" href="assets/templates/v30015/css/default_modified.css" id="mainstylesheet" type="text/css" media="screen" />
	<link href="favicon.ico" type="image/x-icon" rel="icon" />
    <link href="favicon.ico" type="image/x-icon" rel="shortcut icon" />
	<link href="apple-touch-icon.png" type="image/png" rel="apple-touch-icon" />
	
	<!--[if IE]>
    <style type="text/css">
		.qmmc { zoom:1; }
		.jcarousel-next-disabled-horizontal, .jcarousel-next-disabled-horizontal:hover, .jcarousel-next-disabled-horizontal:focus, .jcarousel-next-disabled-horizontal:active, .jcarousel-prev-disabled-horizontal, .jcarousel-prev-disabled-horizontal:hover, .jcarousel-prev-disabled-horizontal:focus, .jcarousel-prev-disabled-horizontal:active { -ms-filter:"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)"; filter:alpha(opacity=50); }
    </style>
    <![endif]-->
	<!--[if lte IE 8]>
	<style type="text/css">
		#qm0 .subCat { border:1px solid #ccc; border-width:0 1px 1px 0; }
		#featuredCategories h2 { font-size:17px; }
		div.badge { float:left; display:inline; }
	</style>
	<![endif]-->
	<!--[if IE 7]>
	<style type="text/css">
		#cart-page input.custom_button { float:none!IMPORTANT; }
		#cart-page input.custom_checkout { margin-top:-15px!IMPORTANT; } /* NOTE: Not Always Needed */
		#featCatScroller img { clear:none!IMPORTANT; display:inline!IMPORTANT; }
		#social a { width:100px; white-space:nowrap; }
		#slogan span { position:relative; float:left; padding-top:5px; }
		#newsletter { width:300px; }
		input#newsletterBox { width:165px; }
		#banner { background-position:101% top; }
		#testimonials { width:100%; }
		a.mb-scrollButtons.mb-left { left:20px!IMPORTANT; }
		a.mb-scrollButtons.mb-right { right:-81px!IMPORTANT; }
		div.mb-scroll { left:50px!IMPORTANT; }
	</style>
	<![endif]-->
	
	<!--START: FRAME_RSSFEEDS -->
	<link rel="alternate" type="application/rss+xml" title="Featured Items (RSS 2.0)" href="http://www.customfurnitureworld.com/rss.asp?type=home">
	<link rel="alternate" type="application/rss+xml" title="Products On Sale (RSS 2.0)" href="http://www.customfurnitureworld.com/rss.asp?type=onsale">
	<link rel="alternate" type="application/rss+xml" title="New Releases (RSS 2.0)" href="http://www.customfurnitureworld.com/rss.asp?type=newreleases">
	<link rel="alternate" type="application/rss+xml" title="Best Sellers (RSS 2.0)" href="http://www.customfurnitureworld.com/rss.asp?type=bestsellers">
	<link rel="alternate" type="application/rss+xml" title="Latest Blog Posts (RSS 2.0)" href="http://www.customfurnitureworld.com/rss.asp?type=blog">
	<!--START: RSSFEEDS_CATEGORIES-->
	<link rel="alternate" type="application/rss+xml" title=" (RSS 2.0)" href="http://www.customfurnitureworld.com/rss.asp?type=category&catid=[catid]">
	<!--END: RSSFEEDS_CATEGORIES-->
	<!--END: FRAME_RSSFEEDS -->
	
	<script language="JavaScript" src="assets/templates/common/js/utilities.js" type="text/JavaScript"></script>
	<script type="text/javascript" src="//ajax.googleapis.com/ajax/libs/jquery/1.7.1/jquery.min.js"></script>
	<script type="text/javascript">
		$.noConflict();
		var _gaq = _gaq || [];
		_gaq.push(['_setAccount', 'XXXXXXXXX']);
		_gaq.push(['_trackPageview']);
		(function() {
			var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
			ga.src = ('https:' == document.location.protocol ? 'https://ssl': 'http://www') + '.google-analytics.com/ga.js';
			(document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(ga);
		})();
	</script>
	<title>404</title>
	<meta name="description" content="">
<meta name="keywords" content="chic country furniture, country style furniture, country chic furniture, vanity furniture">
	<script type="text/javascript">

  var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-10594141-1']);
  _gaq.push(['_trackPageview']);

  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://ssl': 'http://www') + '.google-analytics.com/ga.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();

   </script>
<script type="text/javascript">
var __lc = {};
__lc.license = 1091205;

(function() {
  var lc = document.createElement('script'); lc.type = 'text/javascript'; lc.async = true;
  lc.src = ('https:' == document.location.protocol ? 'https://': 'http://') + 'cdn.livechatinc.com/tracking.js';
  var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(lc, s);
})();
</script><meta name="google-site-verification" content="-3ihhzlayU5xOyoFgnfYAAu-9ARYAbt2VKnCYjQ4Y98" />
<link media="screen" rel="stylesheet" href="/assets/templates/common/js/quick_view.css" >
<script src="/assets/templates/common/js/quick_view.js" type="text/javascript"></script>
</head>
<body>
	<div id="header-bg"></div>
	<!--[if lt IE 7]><p class="chromeframe">Your browser is <em>ancient!</em> <a href="http://browsehappy.com/">Upgrade to a different browser</a> or <a href="http://www.google.com/chromeframe/?redirect=true">install Google Chrome Frame</a> to experience this site.</p><![endif]-->
	<!--[if lte IE 7]><center><![endif]-->
	<div id="container">
		<div id="header">
			<div id="topHeader">
				<div id="logo">
					<a href="/" title="Custom Furniture World Home Page"><img src="assets/templates/v30015/images/logo.png" alt="Custom Furniture World" height="86" width="156" /></a>
				</div><!-- END #logo -->
				<h1 id="slogan"><span>Chic Furniture</span> For Your Home</h1>
				<div id="miniCart">
					<ul>
						<li><a href="/" title="Custom Furniture World Home">Home</a></li>
						<li> | </li>
						<li><a href="myaccount.asp" title="My Account">My Account</a></li>
						<li> | </li>
						<!--START: SHOPPING_CART-->
						<li><a href="view_cart.asp" title="Shopping Cart">View Cart (0)</a></li>
						<!--END: SHOPPING_CART-->
					</ul>
				</div><!-- END #miniCart -->
				<div id="banners">
					<div id="banner1" class="banner">
						<span><a href="http://www.customfurnitureworld.com/returns.html" title="Click Here For More Info">No Hassle Returns</a></span>
					</div><!-- END #banner1.banner -->
					<div id="banner2" class="banner">
						<span><a href="http://www.customfurnitureworld.com/guarantee.html" title="Click Here For More Info">Low Price Guarantee</a></span>
					</div><!-- END #banner2.banner -->
				</div><!-- END #banners -->
				<div id="headerPromo">
					<a href="http://www.customfurnitureworld.com/Shipping_ep_41.html" title="Click Here For Details"><img src="assets/templates/v30015/images/banner_170x61_freeShipping.png" alt="Free Shipping and Easy Returns" height="61" width="170" /></a>
				</div><!-- END #headerPromo -->
			</div>
			<!--START: FRAME_CATEGORY-->
			<div id="menu">
				<ul id="qm0" class="qmmc">
					<!--START: CATEGORIES-->
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Cabinets-Storage_c_253.html" title="Cabinets & Storage">Cabinets & Storage</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Armoire-Furniture_c_3.html" title="Armoire Furniture">Armoire Furniture</a></li>
							
							<li><a href="Bookcases_c_232.html" title="Bookcases">Bookcases</a></li>
							
							<li><a href="Chest-of-Drawers_c_231.html" title="Chest of Drawers">Chest of Drawers</a></li>
							
							<li><a href="Cupboards-and-Cabinets_c_5.html" title="Cupboards and Cabinets">Cupboards and Cabinets</a></li>
							
							<li><a href="Hutches_c_9.html" title="Hutches">Hutches</a></li>
							
							<li><a href="Sideboards-Buffets_c_22.html" title="Sideboards & Buffets">Sideboards & Buffets</a></li>
							
							<li><a href="Shelves-Book-Shelves_c_2.html" title="Shelves & Book Shelves">Shelves & Book Shelves</a></li>
							
							<li><a href="TV-Units-and-Consoles_c_13.html" title="TV Units and Consoles">TV Units and Consoles</a></li>
							
							<li><a href="Vanity-Sinks_c_17.html" title="Vanity Sinks">Vanity Sinks</a></li>
							
							<li><a href="Wine-Bars_c_68.html" title="Wine Bars">Wine Bars</a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Kitchen-Tables_c_254.html" title="Kitchen & Tables">Kitchen & Tables</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Console-Tables_c_16.html" title="Console Tables">Console Tables</a></li>
							
							<li><a href="Coffee-Tables_c_6.html" title="Coffee Tables">Coffee Tables</a></li>
							
							<li><a href="Desks_c_7.html" title="Desks">Desks</a></li>
							
							<li><a href="Dining-Tables_c_8.html" title="Dining Tables">Dining Tables</a></li>
							
							<li><a href="Kitchen-Carts-and-Islands_c_107.html" title="Kitchen Carts and Islands">Kitchen Carts and Islands</a></li>
							
							<li><a href="Side-Tables-Nightstands_c_15.html" title="Side Tables & Nightstands">Side Tables & Nightstands</a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Beds_c_14.html" title="Beds">Beds</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Wood-Beds_c_54.html" title="Wood Beds">Wood Beds</a></li>
							
							<li><a href="Iron-Beds_c_55.html" title="Iron Beds">Iron Beds</a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Seating_c_4.html" title="Seating">Seating</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Barstools_c_30.html" title="Barstools">Barstools</a></li>
							
							<li><a href="Benches_c_31.html" title="Benches">Benches</a></li>
							
							<li><a href="Dining-Chairs_c_135.html" title="Dining Chairs">Dining Chairs</a></li>
							
							<li><a href="Accent-Seating_c_226.html" title="Accent Seating">Accent Seating</a></li>
							
							<li><a href="Sofas_c_59.html" title="Sofas">Sofas</a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Lighting_c_61.html" title="Lighting">Lighting</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Chandelier_c_131.html" title="Chandelier">Chandelier</a></li>
							
							<li><a href="Hanging-Light_c_194.html" title="Hanging Light">Hanging Light</a></li>
							
							<li><a href="Lamps_c_64.html" title="Lamps">Lamps</a></li>
							
							<li><a href="Wall-Light_c_195.html" title="Wall Light">Wall Light</a></li>
							
							<li><a href="Wine-Barrel-Chandeliers-_c_28.html" title="Wine Barrel Chandeliers ">Wine Barrel Chandeliers </a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Home-Decor_c_255.html" title="Home Decor">Home Decor</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Decorative-Items_c_256.html" title="Decorative Items">Decorative Items</a></li>
							
							<li><a href="Clocks_c_212.html" title="Clocks">Clocks</a></li>
							
							<li><a href="Accent-Furniture_c_62.html" title="Accent Furniture">Accent Furniture</a></li>
							
							<li><a href="Mirrors_c_23.html" title="Mirrors">Mirrors</a></li>
							
							<li><a href="Textiles-for-the-Home_c_257.html" title="Textiles for the Home">Textiles for the Home</a></li>
							
							<li><a href="Screens_c_67.html" title="Screens">Screens</a></li>
							
							<li><a href="Wall-Decor_c_10.html" title="Wall Decor">Wall Decor</a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					
					<!--START: CATEGORY_FORMAT-->
					<li><a href="Shop-by-Style_c_258.html" title="Shop by Style">Shop by Style</a>
					<!--END: CATEGORY_FORMAT-->
						<ul class="subCat">
							<!--START: SUB_CATEGORY_FORMAT-->
							<li><a href="Classic-Comfort-Slipcover-Collection_c_247.html" title="Classic Comfort Slipcover Collection">Classic Comfort Slipcover Collection</a></li>
							
							<li><a href="http://www.customfurnitureworld.com/Coastal-Living-Collections_ep_93-1.html" title="Coastal Living Collection">Coastal Living Collection</a></li>
							
							<li><a href="Cottage-Home-Collection_c_251.html" title="Cottage Home Collection">Cottage Home Collection</a></li>
							
							<li><a href="Distressed-and-Reclaimed-Wood-Collection_c_248.html" title="Distressed and Reclaimed Wood Collection">Distressed and Reclaimed Wood Collection</a></li>
							
							<li><a href="Elegant-Classics-Collection_c_249.html" title="Elegant Classics Collection">Elegant Classics Collection</a></li>
							
							<li><a href="French-Chic-Collection_c_250.html" title="French Chic Collection">French Chic Collection</a></li>
							
							<li><a href="Vintage-Industrial-Chic-Home_c_246.html" title="Vintage Industrial Chic Home">Vintage Industrial Chic Home</a></li>
							<!--END: SUB_CATEGORY_FORMAT-->
						</ul>
					</li>
					<!--END: CATEGORIES-->
				</ul>
			</div>
			<!--END: FRAME_CATEGORY-->
			<div id="headBottom">
				<div id="banner">
					
					<div id="bannerSep"></div><!-- END #bannerSep -->
				</div><!-- END #banner -->
				<div id="search">
					<div id="FRAME_SEARCH" ><!--START: FRAME_SEARCH-->
					<form action="search.asp" method="get" id="searchForm" name="searchform">
						<h4><label for="searchBox">Find It</label></h4>
						<fieldset>
							<input type="text" name="keyword" id="searchBox" class="placeholder" />
							<input type="submit" value="Search" id="searchBtn" name="search" />
						</fieldset>
					</form>
					<!--END: FRAME_SEARCH--></div>
				</div><!-- END #search -->
			</div><!-- END #headBottom -->
		</div><!-- END #header -->
		<!--start middle column-->
		<div id="middle">
			  <table width="98%" cellspacing="0" cellpadding="2" border="0">
  <!--START: BODY_HEADER-->              
    
   

	    <tr> 
		<td style="font-size: xx-large; font-family: Arial, Helvetica, sans-serif; color: #5269b2;">Sorry This Item Has Been Discontinued...</td> 
	    </tr>
		<tr><td style="font-size: large; font-family: Arial, Helvetica, sans-serif; color: #000;">For further assistance, please call us at 1-800-991-7058</td></tr>
		<tr></tr>
		<tr> 
		
    </tr>
    <tr>
      <td> </td>
    </tr>
		<br>
		<br>
  </table> 


		</div><!-- END #middle -->
		<!--end middle column-->
		<div id="push"></div>
	</div><!-- END #container -->
	<div id="footWrap">
		<div id="footer">
			<div id="topFooter">

				<div id="social">
					<a href="http://www.facebook.com/pages/Custom-Furniture-World/177682555611867" title="Join Us on Facebook" class="fb" rel="external"><img src="assets/templates/v30015/images/facebook-follow.jpg" /></a>
					<a href="http://twitter.com/cfwfurniture" title="Follow Us on Twitter" class="tw" rel="external"><img src="assets/templates/v30015/images/twitter-follow.jpg" /></a>
					<a href="http://pinterest.com/dinajanicke/" title="Follow Us on Pinterest" class="pin" rel="external"><img src="assets/templates/v30015/images/pinterest-follow.jpg" /></a>
				</div><!-- END #social.footCol -->

				<div id="newsletter" class="footCol">
					<h4>Connect With Us</h4>
					<p>Sign up for Exclusive Offers</p>
					<form action="mailing_list.asp?action=add" method="post" id="newsletterForm" name="mailing" onsubmit="return mailing_list();">
						<fieldset>
							<input type="text" name="email" id="newsletterBox" class="placeholder" />
							<input type="hidden" value="1" name="subscribe" />
							<input type="submit" value="Submit" name="www" id="newsletterBtn" />
						</fieldset>
					</form><!-- END #newsletterForm -->
				</div><!-- END #newsletter.footCol -->
				<div id="contact" class="footCol">
					<h3>Contact Us</h3>
					<strong><!--800-991-7058-->1-800-991-7058</strong>
					<strong><a href="mailto:sales@customfurnitureworld.com" title="Send Us An Email">Sales@CustomFurnitureWorld.com</a></strong>
				</div><!-- END #contact.footCol -->
			</div><!-- END #topFooter -->
			<div id="foot">
				<div id="footMenu">
				
					<div class="footSection" style="margin-left:50px;">
						<strong>Service & Support</strong>
						<ul style="width:280px;">
							<li style="width:140px;"><a href="contact.html" title="Contact Us">Contact Us</a></li>
							<li style="width:140px;"><a href="guarantee.html" title="Our Guarantee">Our Guarantee</a></li>
						
							<li style="width:140px;"><a href="http://www.frenchcountryfurnitureonline.com/" target="_blank" title="Blog">Blog</a></li>
							<li style="width:140px;"><a href="policy.html" title="Terms and Conditions">Terms and Conditions</a></li>
							
							<li style="width:140px;"><a href="purchasing-info.html" title="Purchasing Info">Purchasing Info</a></li>
							<li style="width:140px;"><a href="privacy.html" title="Privacy Policy">Privacy Policy</a></li>
							
							<li style="width:140px;"><a href="custom-finishes.html" title="Custom Finishes">Custom Finishes</a></li>
						</ul>
					</div>
					<div class="footSection">
						<strong>My Account</strong>
						<ul style="width:129px;">
							<li><a href="myaccount.asp" title="My Account">My Account</a></li>
						</ul>
					</div>
					<div class="footSection">
						<strong>About Us</strong>
						<ul style="width:185px;">
							<li><a href="about-us.html" title="About Us">About Us</a></li>
							<li><a href="affiliateInfo.asp" title="Affiliate Program">Affiliate Program</a></li>
							<li><a href="sitemap.html" title="Sitemap">Sitemap</a></li>
							<li><a href="testimonials.html" title="Testimonials">Testimonials</a></li>
						</ul>
					</div>
					<div class="footSection" style="border:0">
						<strong>Contact Us</strong>
						<ul style="width:225px;">
							<li>1-800-991-7058</li>
							<li><a href="mailto:sales@customfurnitureworld.com">sales@customfurnitureworld.com</a></li>
						</ul>
					</div>
				
				<div class="hidden">
					<div id="FRAME_MENU" ><!--START: FRAME_MENU-->
					<ul id="links">
						<!--START: menuitems_view-->
						<li> | </li>
						<li><a href="about-us.html" title="About Us">About Us</a></li>
						
						<li> | </li>
						<li><a href="privacy.html" title="Privacy Policy">Privacy Policy</a></li>
						
						<li> | </li>
						<li><a href="policy.html" title="Terms and Conditions">Terms and Conditions</a></li>
						
						<li> | </li>
						<li><a href="sitemap.html" title="Sitemap">Sitemap</a></li>
						<!--END: menuitems_view-->
					</ul>
					<!--END: FRAME_MENU--></div>
					<div id="FRAME_LINKS" ><!--START: FRAME_LINKS-->
					<ul id="info">
						<!--START: LINKS-->
						<li> | </li>
						<li><a href="http://www.frenchcountryfurnitureonline.com/" title="Blog" target="_blank">Blog</a></li>
						
						<li> | </li>
						<li><a href="testimonials.html" title="Testimonials" target="_self">Testimonials</a></li>
						
						<li> | </li>
						<li><a href="custom-finishes.html" title="Custom Finishes" target="_self">Custom Finishes</a></li>
						
						<li> | </li>
						<li><a href="purchasing-info.html" title="Purchasing Info" target="_self">Purchasing Info</a></li>
						
						<li> | </li>
						<li><a href="contact.html" title="Contact Us" target="_self">Contact Us</a></li>
						
						<li> | </li>
						<li><a href="myaccount.asp" title="My Account" target="_self">My Account</a></li>
						
						<li> | </li>
						<li><a href="guarantee.html" title="Low Price Guarantee" target="_self">Low Price Guarantee</a></li>
						
						<li> | </li>
						<li><a href="affiliateInfo.asp" title="Affiliate Program" target="_self">Affiliate Program</a></li>
						
						<li> | </li>
						<li><a href="returns.html" title="No Hassle Returns" target="_self">No Hassle Returns</a></li>
						
						<li> | </li>
						<li><a href="http://www.winebarrelchandelier.net/" title="Wine Barrel Chandeliers" target="_self">Wine Barrel Chandeliers</a></li>
						<!--END: LINKS-->
					</ul>
					<!--END: FRAME_LINKS--></div>
				</div>
				
				
				</div><!-- END #footMenu -->
				<div id="badges">
					<div class="badge">
						<script src="//static.getclicky.com/js" type="text/javascript"></script>
					</div><!-- END .badge -->
					<div class="badge">
						<!--  GeoTrust QuickSSL [tm] Smart Icon tag. Do not edit. -->
						<script type="text/javascript" src="//smarticon.geotrust.com/si.js"></script>
						<!-- end  GeoTrust Smart Icon tag -->
					</div><!-- END .badge -->
					<div class="badge" class="whitebg">
						<a href="https://www.mcafeesecure.com/RatingVerify?ref=www.customfurnitureworld.com" target="_blank" rel="external"><img oncontextmenu="alert('Copying Prohibited by Law - McAfee Secure is a Trademark of McAfee, Inc.'); return false;" alt="McAfee SECURE sites help keep you safe from identity theft, credit card fraud, spyware, spam, viruses and online scams" src="https://images.scanalert.com/meter/www.customfurnitureworld.com/13.gif" width="94" border="0" height="54"></a>
					</div><!-- END .badge -->
					<div class="badge">
						<a href="http://www.bbb.org/south-east-florida/business-reviews/antique-reproductions-retail/custom-furniture-world-in-deerfield-beach-fl-92020328#sealclick" title="Click for the Business Review of Custom Furniture World LLC, an Antiques - Reproductions in Deerfield Beach FL" rel="external author" style="background:#fff;border-radius:6px;display:block;">
							<img src="http://seal-seflorida.bbb.org/seals/blue-seal-153-100-customfurnitureworldllc-92020328.png" style="border: 0pt none; width: 153px; height: 100px;" alt="Custom Furniture World LLC is a BBB Accredited Business. Click for the BBB Business Review of this Antiques - Reproductions in Deerfield Beach FL" height="100" width="153" />
						</a>
					</div><!-- END .badge -->
				</div><!-- END #badges -->
				<div id="copyright">
					<p>Copyright  2012 <a href="/" title="Custome Furniture World">Custom Furniture World</a>. All Rights Reserved. <br/>Design by Zinger Web. Developed by <a href="http://www.visioncourse.com/" title="SEO Auditing, free website SEO Tools, Organic SEO Service Provider, Internet Based Marketing Tools" rel="external">VisionCourse, LLC</a></p>
				</div><!-- END #copyright -->
			</div><!-- END #foot -->
		</div><!-- END #footer -->
	</div><!-- END #footWrap -->
	<!--[if lte IE 7]></center><![endif]-->
    <script type="text/javascript" src="assets/templates/v30015/js/base.js"></script>
	<script type="text/javascript">
		(function($){
			$('#featCatScroller li:first-child').css({'background':'none'});
			
			$('#slides').slides({
				preload: true,
				preloadImage: 'assets/templates/v30015/images/loading.gif',
				play: 5000,
				pause: 2500,
				hoverPause: true,
				effect: 'fade'
			});
			
			$('#featCatScroller').jcarousel({
				scroll:1
			});
			
			$(function() {
				$('.qmmc').css({'visibility':'visible'});
				$('.qmmc ul').each(function(){
					if (!$(this).children().length) {
						$(this).prev('a').attr('class','standard');
						$(this).remove();
					}
				});
				if ( $('#qm0').length > 0 && window.qm_create) { qm_create(0,false,0,500,false,false,false,false,false); }
				
				var t;
				var Rotate = function($now) {
					var current = $('#testimonials li:visible');
					if ( $now == "next" ) { var slide = current.next().length ? current.next(): current.parent().children(':first');  }
					if ( $now == "prev" ) { var slide = current.prev().length ? current.prev(): current.parent().children(':last');   }
			
					if ( $now ) {
						current.hide();
						slide.fadeIn();
					}
					
					clearTimeout(t);
					t = setTimeout(function(){Rotate("next")}, 7000);
				}
				$('#testimonials li').hide();
				$('#testimonials li:first').show();
				$('#testimonials li').mouseleave(function(){ Rotate("next"); });
				Rotate();
			});
		})(jQuery);
	</script>
	<script type="text/javascript">
		/* Fallback incase jQuery doesn't load */
		if(!window.jQuery) {
			document.getElementById('qm0').style.visibility = 'visible';
		}
	</script>
	<!--START: 3dcart stats-->

	<script type="text/javascript">
		var file='/stats/count.asp';
		
		var stats_d=new Date(); 
		var stats_s=stats_d.getSeconds(); 
		var stats_m=stats_d.getMinutes();
		var stats_x=stats_s*stats_m;
		var prdID = '[catalogid]';
		var catID = '[catid]';
		
		stats_f='' + escape(document.referrer); stats_f=stats_f.replace('_','----');
		if (navigator.appName=='Netscape'){stats_b='NS';} 
		if (navigator.appName=='Microsoft Internet Explorer'){stats_b='MSIE';} 
		if (navigator.appVersion.indexOf('MSIE 3')>0) {stats_b='MSIE';}
		stats_u='' + escape(document.URL); stats_u=stats_u.replace('_','----'); stats_w=screen.width; stats_h=screen.height; 
		stats_v=navigator.appName; 
		stats_fs = window.screen.fontSmoothingEnabled;
		if (stats_v != 'Netscape') {stats_c=screen.colorDepth;}
		else {stats_c=screen.pixelDepth;}
		stats_j=navigator.javaEnabled();
		info='w=' + stats_w + '&h=' + stats_h + '&c=' + stats_c + '&r=' + stats_f + '&u='+ stats_u + '&fs=' + stats_fs + '&b=' + stats_b + '&x=' + stats_x + '&cat=' + catID + '&prd=' + prdID;
		document.write('<img src="' + file + '?'+info+ '" width=1 height=1 border=0>');
	</script>
	<noscript>
	<img src="/stats/count.asp" width=90 height=30 border=0 alt="">
	</noscript>
	<!-- Start of HubSpot Logging Code  -->
	<script type="text/javascript" >
		var hs_portalid=108096; 
		var hs_salog_version = "2.00";
		var hs_ppa = "customfurnitureworld.app10.hubspot.com";
		document.write(unescape("%3Cscript src='" + document.location.protocol + "//" + hs_ppa + "/salog.js.aspx' type='text/javascript'%3E%3C/script%3E"));
	</script>
	<!-- End of HubSpot Logging Code -->
	<a title="Web Statistics" href="http://getclicky.com/66416581"><img alt="Web Statistics" src="//static.getclicky.com/media/links/badge.gif" border="0" /></a>
<script src="//static.getclicky.com/js" type="text/javascript"></script>
<script type="text/javascript">try{ clicky.init(66416581); }catch(e){}</script>
<noscript><p><img alt="Clicky" width="1" height="1" src="//in.getclicky.com/66416581ns.gif" /></p></noscript>	
<table width="100%" height="40"><tr><td> </td></tr></table>

<div id="admin_open_popup" style="display:none;">


<a href='#' onClick='window.location.reload();'><img src="admin_bar/images/launchCP.png"  border="0" /></a>

</div>
<div id="applying_template" style="display:none;">
<a href='#' onClick='window.location.reload();'><img src="admin/templates/images/template-applying.png" border="0"/></a>
</div>
</body>
</html>
<!--Process Time: 140 MilliSeconds.-->
