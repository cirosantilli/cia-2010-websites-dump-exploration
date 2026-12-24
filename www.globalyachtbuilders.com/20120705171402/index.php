<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Global Yacht Builders 宏海遊艇股份有限公司 - Yachts</title>
<meta name="title" content="Yachts" />
<meta name="author" content="Administrator" />
<meta name="description" content="globalyachtbuilders" />
<meta name="keywords" content="globalyacht,hunt52,hunt68,hunt44,yacht,sportyacht, global yacht,hunt" />
<meta name="Generator" content="Joomla! - Copyright (C) 2005 - 2007 Open Source Matters. All rights reserved." />
<meta name="robots" content="index, follow" />
<!-- +++++++++++++++ frontbox head begin+++++++++++++++  -->
<link  href="http://www.globalyachtbuilders.com/mambots/content/fboxbot/frontbox/fbox.css"  rel="stylesheet" type="text/css"  /><script type="text/javascript" src="http://www.globalyachtbuilders.com/mambots/content/fboxbot/frontbox/fbox_conf.js"></script><script type="text/javascript" src="http://www.globalyachtbuilders.com/mambots/content/fboxbot/frontbox/fbox_engine-min.js"></script>
<!-- +++++++++++++++ frontbox head end+++++++++++++++++  -->
	<link rel="shortcut icon" href="http://www.globalyachtbuilders.com/images/favicon.ico" />
	<script language="JavaScript" type="text/javascript">
<!--function MM_reloadPage(init) {  //reloads the window if Nav4 resized  if (init==true) with (navigator) {if ((appName=="Netscape")&&(parseInt(appVersion)==4)) {document.MM_pgW=innerWidth; document.MM_pgH=innerHeight; onresize=MM_reloadPage; }} else if (innerWidth!=document.MM_pgW || innerHeight!=document.MM_pgH) location.reload();} MM_reloadPage(true);//-->

function toggleBox(szDivID, iState) // 1 visible, 0 hidden
{
  if(document.layers)  // NN4
  {
    document.layers[szDivID].visibility = iState ? "show" : "hide";
  }
  else if(document.getElementById) // gecko(NN6) + IE5+
  {
    var obj = document.getElementById(szDivID);
    obj.style.visibility = iState ? "visible" : "hidden";
  }
  else if(document.all) //IE 4
  {
    document.all[szDivID].style.visibility = iState ? "visible" : "hidden";
  }
}


/*

Better(?) Image fader (C)2004 Patrick H. Lauke aka redux

Inspired by Richard Rutter / Clagnut http://www.clagnut.com/blog/1299/ 

Original concept and code adapted from Couloir http://www.couloir.org/ 

preInit "Scheduler" idea by Cameron Adams aka The Man in Blue
http://www.themaninblue.com/writing/perspective/2004/09/29/ 

*/

/* general variables */

var fadeTargetId = 'photo'; /* change this to the ID of the fadeable object */
var	fadeTarget;
var preInitTimer;
preInit();

/* functions */

function preInit() {
	/* an inspired kludge that - in most cases - manages to initially hide the image
	   before even onload is triggered (at which point it's normally too late, and a nasty flash
	   occurs with non-cached images) */
	if ((document.getElementById)&&(fadeTarget=document.getElementById(fadeTargetId))) {
		fadeTarget.style.visibility = "hidden";
		if (typeof preInitTimer != 'undefined') clearTimeout(preInitTimer); /* thanks to Steve Clay http://mrclay.org/ for this small Opera fix */
	} else {
		preInitTimer = setTimeout("preInit()",2);
	}
}

function fadeInit() {
	if (document.getElementById) {
		/* get a handle on the fadeable object, to make code later more manageable */
		preInit(); /* shouldn't be necessary, but IE can sometimes get ahead of itself and trigger fadeInit first */
		/* set the initial opacity in a (hopefully) cross browser way
		   notice that because of the way the image is in front, and not obfuscated
		   by another object we need to "fade out", i don't need a fallback mechanism
		   to show/hide the covering object...the image is just there, full stop */
		if (fadeTarget.style.MozOpacity!=null) {  
			/* Mozilla's pre-CSS3 proprietary rule */
			fadeTarget.style.MozOpacity = 0;
		} else if (fadeTarget.style.opacity!=null) {
			/* CSS3 compatible */
			fadeTarget.style.opacity = 0;
		} else if (fadeTarget.style.filter!=null) {
			/* IE's proprietary filter */
			fadeTarget.style.filter = "alpha(opacity=0)";
		}
		/* make the object visible again */
		fadeTarget.style.visibility = 'visible';
		window.setTimeout("fadeIn(0)", 500);
	}
}

function fadeIn(opacity) {
	if (fadeTarget) {
		if (opacity <= 100) {
			if (fadeTarget.style.MozOpacity!=null) {
				/* Mozilla's pre-CSS3 proprietary rule */
				fadeTarget.style.MozOpacity = (opacity/100)-.001;
				/* the .001 fixes a glitch in the opacity calculation which normally results in a flash when reaching 1 */
			} else if (fadeTarget.style.opacity!=null) {
				/* CSS3 compatible */
				fadeTarget.style.opacity = (opacity/100)-.001;
			} else if (fadeTarget.style.filter!=null) {
				/* IE's proprietary filter */
				fadeTarget.style.filter = "alpha(opacity="+opacity+")";
				/* worth noting: IE's opacity needs values in a range of 0-100, not 0.0 - 1.0 */ 
			}
			opacity += 10;
			window.setTimeout("fadeIn("+opacity+")", 30);
		}
	}
}

/* initialise fader by hiding image object first */
addEvent (window,'load',fadeInit)



/* 3rd party helper functions */

/* addEvent handler for IE and other browsers */
function addEvent(elm, evType, fn, useCapture) 
// addEvent and removeEvent
// cross-browser event handling for IE5+,  NS6 and Mozilla
// By Scott Andrew
{
 if (elm.addEventListener){
   elm.addEventListener(evType, fn, useCapture);
   return true;
 } else if (elm.attachEvent){
   var r = elm.attachEvent("on"+evType, fn);
   return r;
 }
} 
</script>
		<link rel="stylesheet" type="text/css" href="http://www.globalyachtbuilders.com/templates/ol_lipe2/css/template_css.css" />
        <style type="text/css">
<!--
.style1 {font-family: Arial, Helvetica, sans-serif}
.style2 {color: #000000}
-->
        </style>
</head>
<body class="page_bg" bgcolor="#ffffff" leftmargin="0" marginheight="0" marginwidth="0" topmargin="0">
<br />
<table class="kuqe" width="950" border="0" align="center" cellpadding="0" cellspacing="0" bgcolor="eeeeee">
			<tr>
				<td valign="top" bgcolor="#FFFFFF" class="greybg">
			  <table width="100%" border="0" align="center" cellpadding="0" cellspacing="0" bgcolor="white">
					
						<tr>
						  <td bgcolor="94b4ca"><div align="right">
						    <table width="100%" border="0" align="center" cellpadding="0" cellspacing="0">
                              <tr>
                                <td width="950" background="./templates/ol_lipe2/images/top.png">
                                  <div align="left">
                                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                      
                                      <tr>
                                        <td width="265">&nbsp;</td>
                                        <td width="515"><!-- Begin menu -->
<div id="jaframeid" style="position:absolute;top:1px;left:1px;height:0px;width:0px;overflow:hidden">
					
					<a href="http://www.joomlart.com"><h1>Transmenu powered by JoomlArt.com - Mambo Joomla Professional Templates Club</h1> </a>
						
					</div>
			<link rel="stylesheet" type="text/css" href="http://www.globalyachtbuilders.com/modules/ja_transmenu/transmenuh.css">
			<script language="javascript" src="http://www.globalyachtbuilders.com/modules/ja_transmenu/transmenu.js"></script>
		<div id="wrap"><div id="menu"><table cellpadding=0 cellspacing=0 border=0><tr><td><a href="http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=1&Itemid=14" class="mainlevel-trans" id="menu14">Yachts</a></td><td><a href="http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=14&Itemid=30" class="mainlevel-trans" id="menu30">Company</a></td><td><a href="http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=69&Itemid=121" class="mainlevel-trans" id="menu121">News/Events</a></td><td><a href="http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=17&Itemid=33" class="mainlevel-trans" id="menu33">Dealers</a></td><td><a href="http://www.globalyachtbuilders.com/index.php?option=com_contact&Itemid=63" class="mainlevel-trans" id="menu63">Contact</a></td></tr></table></div></div>
			<script language="javascript">
			if (TransMenu.isSupported()) {
				TransMenu.updateImgPath('http://www.globalyachtbuilders.com/modules/ja_transmenu/');
				var ms = new TransMenuSet(TransMenu.direction.down, 0, 0, TransMenu.reference.bottomLeft);
				TransMenu.subpad_x = 1;
				TransMenu.subpad_y = 0;

			var tmenu14 = ms.addMenu(document.getElementById("menu14"));
tmenu14.addItem("Key Features", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=7&Itemid=17", 0, 0);
tmenu14.addItem("GLOBAL / HUNT 68 FB", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=11&Itemid=70", 0, 0);
var tmenu70 = tmenu14.addMenu(tmenu14.items[1]);
tmenu70.addItem("Gallery", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=11&Itemid=27", 0, 0);
tmenu70.addItem("Deck Plan", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=12&Itemid=28", 0, 0);
tmenu70.addItem("Download", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=13&Itemid=29", 0, 0);
tmenu14.addItem("GLOBAL / HUNT 68 EX", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=9&Itemid=69", 0, 0);
var tmenu69 = tmenu14.addMenu(tmenu14.items[2]);
tmenu69.addItem("Gallery", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=9&Itemid=25", 0, 0);
tmenu69.addItem("Deck Plan", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=8&Itemid=23", 0, 0);
tmenu69.addItem("Download", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=10&Itemid=26", 0, 0);
tmenu14.addItem("GLOBAL / HUNT 72", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=44&Itemid=95", 0, 0);
tmenu14.addItem("HUNT 52", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=40&Itemid=82", 0, 0);
var tmenu82 = tmenu14.addMenu(tmenu14.items[4]);
tmenu82.addItem("Gallery", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=36&Itemid=83", 0, 0);
tmenu82.addItem("Deck Plan", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=37&Itemid=84", 0, 0);
tmenu14.addItem("HUNT 44", "http://www.globalyachtbuilders.com/download/hunt44-introduction.pdf", 0, 0);

				document.getElementById("menu30").onmouseover = function() {
					ms.hideCurrent();
				}
				var tmenu121 = ms.addMenu(document.getElementById("menu121"));
tmenu121.addItem("News", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=69&Itemid=122", 0, 0);
tmenu121.addItem("Events", "http://www.globalyachtbuilders.com/index.php?option=com_content&task=view&id=16&Itemid=123", 0, 0);

				document.getElementById("menu33").onmouseover = function() {
					ms.hideCurrent();
				}
				
				document.getElementById("menu63").onmouseover = function() {
					ms.hideCurrent();
				}
				
				TransMenu.renderAll();
			}
			init1=function(){TransMenu.initialize();}
			if (window.attachEvent) {
				window.attachEvent("onload", init1);
			}else{
				TransMenu.initialize();			
			}
			</script>
		<!-- End menu -->


</td>
                                        <td width="170"><table width="26%" border="0" align="left" cellpadding="0" cellspacing="0">
                                          <tr>
                                            <td width="6%">&nbsp;</td>
                                            <td width="21%"><div align="center"><a href="./index.php" target="_self" class="style2">Home</a></div></td>
                                            <td width="6%">&nbsp;</td>
                                            <td width="6%"><div align="center"></div></td>
                                            <td width="26%"><div align="center"><a href="./index.php?option=com_content&amp;task=view&amp;id=27&amp;Itemid=65" target="_self" class="style2">Sitemap</a></div></td>
                                            <td width="5%">&nbsp;</td>
                                            <td width="6%"><div align="center"></div></td>
                                            <td width="24%"><div align="center" class="style1"></div></td>
                                          </tr>
                                        </table></td>
                                      </tr>
                                    </table>
                                  </div></td>
                              </tr>
                            </table>
						  </div></td>
						</tr>
						<tr>
						  <td bgcolor="#FFFFFF"><div align="center">
						    <table width="50%" border="0" cellspacing="0" cellpadding="0">
                              <tr>
                                <td bgcolor="#FFFFFF"><div align="center">
                                  <script type="text/javascript" src="images/swfobject.js"></script>
                                    <div id="flashcontent">?��??�放 Flash ?�替�???��??�容</div>
                                  <script type="text/javascript">
     var fo = new FlashObject("./templates/ol_lipe2/images/boat.swf", "mymovie", "950", "350", "7", "#ff00ff");
     fo.addParam("wmode", "transparent");
     fo.write("flashcontent");
                            </script>
                                </div></td>
                              </tr>
                            </table>
					      </div></td>
					  </tr>
				  </table>
					
                    	

		<table class="contentpaneopen">
		
		<tr>
			<td valign="top" colspan="2">
				<table style="border-width: 0px" align="left" border="0" cellpadding="0" cellspacing="0" height="330" width="419">
	<tbody>
		<tr>
			<td valign="top">
			<table border="0" cellpadding="0" cellspacing="0" height="106" width="133">
				<tbody>
					<tr>
						<td><a href="index.php?option=com_content&amp;task=view&amp;id=9&amp;Itemid=25" target="_self"><img src="images/stories/index_21.gif" alt="index_21.gif" style="width: 129px; height: 78px; border: 0px solid #000000" title="GLOBAL / HUNT 68" border="0" height="78" width="129" /></a></td>
					</tr>
					<tr>
						<td>
						<div class="b12" align="center">
						<span style="font-size: 10pt"><span>GLOBAL / HUNT 68</span></span><span class="b12-1"></span> 
						</div>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
			<td valign="top">
			<table border="0" cellpadding="0" cellspacing="0" height="106" width="142">
				<tbody>
					<tr>
						<td><a href="index.php?option=com_content&amp;task=view&amp;id=36&amp;Itemid=83" target="_self"><img src="images/stories/index_23.gif" alt="index_23.gif" style="width: 138px; height: 78px; border: 0px solid #000000" title="HUNT 52" border="0" height="78" width="138" /></a></td>
					</tr>
					<tr>
						<td>
						<div class="b12" align="center">
						<span style="font-size: 10pt"><span>HUNT 52 </span></span>
						</div>
						</td>
					</tr>
				</tbody>
			</table>
			</td>
			<td valign="top">
			<table border="0" cellpadding="0" cellspacing="0" height="106" width="133">
				<tbody>
					<tr>
						<td><a target="_self"></a><a target="_self"><img src="images/stories/index_25.gif" alt="index_25.gif" style="width: 146px; height: 78px; border: 0px solid #000000" title="CUSTOM BOAT" border="0" height="78" width="146" /></a></td>
					</tr>
					<tr align="center">
						<td align="center"><span></span><span>&nbsp;&nbsp;&nbsp; <span style="font-size: 10pt">CUSTOM BOAT</span></span></td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
		<tr>
			<td colspan="3" valign="top">
			<div style="text-align: center">
			<a href="index.php?option=com_content&amp;task=view&amp;id=44&amp;Itemid=95" target="_self"><img width="388" height="204" class="jce_tooltip" title="GLOBAL/HUNT 72" style="float: left; margin: 5px; border: 0px solid #ffffff;" alt="GLOBAL/HUNT 72" src="http://www.globalyachtbuilders.com/mambots/content/fboxbot/thumbs/index-006_388x204_a22423d913a371d8c3d042c7506ae16e.jpg" /> </a>
			</div>
			</td>
		</tr>
	</tbody>
</table>
<table border="0" cellpadding="0" cellspacing="0" height="299" width="493">
	<tbody>
		<tr>
			<td style="width: 328px; height: 35px" valign="top"><img width="268" height="41" class="jce_tooltip" style="float: left; margin: 5px;" alt="index_26.jpg" src="http://www.globalyachtbuilders.com/mambots/content/fboxbot/thumbs/index-26_268x41_8911a48459ed9fe4cb79042488f8049a.jpg" /></td>
			<td rowspan="2" style="width: 30px">&nbsp;</td>
			<td rowspan="2" valign="top">
			<p>
			<img src="images/stories/index_008.jpg" alt="index_008.jpg" style="width: 235px; height: 322px" title="HUNT 52" height="322" width="235" /> 
			</p>
			</td>
		</tr>
		<tr>
			<td style="padding-right: 18px; padding-left: 22px; padding-top: 8px; background-color: #ffffff" align="left" valign="top">
			<table style="border-collapse: collapse" id="dl_title" border="0" cellspacing="0" height="223" width="233">
				<tbody>
					<tr>
						<td>&nbsp;</td>
					</tr>
					<tr>
						<td><img src="images/index_news%20bol.gif" style="border: 0px solid #000000" id="dl_title__ctl0_Image1" border="0" />&nbsp;<a target="_self"><span style="color: #212e3b"><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"></span></span></span></span></a><a href="index.php?option=com_content&amp;task=view&amp;id=52&amp;Itemid=104" target="_self"><span style="color: #212e3b"><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"> </span></span></span></span></a><u><a href="index.php?option=com_content&amp;task=view&amp;id=52&amp;Itemid=104" target="_self"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff">Hunt52 with IPS900 system progress Update 11 Jan 2011.</span></span></span></u></span></a></u>&nbsp; </td>
					</tr>
					<tr>
						<td><u><a href="index.php?option=com_content&amp;task=view&amp;id=52&amp;Itemid=104" target="_self"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"><br />
						</span></span></span></u></span></a></u></td>
					</tr>
					<tr>
						<td style="height: 10px"><img src="images/index_news%20bol.gif" style="border: 0px solid #000000" id="dl_title__ctl0_Image1" border="0" />&nbsp;<a target="_self"><span style="color: #212e3b"><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"></span></span></span></span></a><a href="index.php?option=com_content&amp;task=view&amp;id=52&amp;Itemid=104" target="_self"><span style="color: #212e3b"><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"> </span></span></span></span></a><a href="index.php?option=com_content&amp;task=view&amp;id=55&amp;Itemid=105" target="_self"><u><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff">New Hunt 44 coming soon !</span></span></span></u></span></u></a> <br />
						</td>
					</tr>
					<tr>
						<td><span style="font-family: 新細明體"><span><br />
						</span></span></td>
					</tr>
					<tr>
						<td style="height: 10px"><img src="images/index_news%20bol.gif" style="border: 0px solid #000000" id="dl_title__ctl0_Image1" border="0" />&nbsp; <a href="index.php?option=com_content&amp;task=view&amp;id=19&amp;Itemid=55"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff">Welcome to the Global Yacht Builders new Web Site and the christen new Hunt 52...</span></span></span></u></span></a><span style="font-family: 新細明體"><span style="color: #000000"> </span><span><br />
						</span></span></td>
					</tr>
					<tr>
						<td><a href="index.php?option=com_content&amp;task=view&amp;id=23&amp;Itemid=59"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"></span></span></span></u></span></a><span style="font-family: 新細明體"></span><span style="font-family: 新細明體"><span><br />
						</span></span></td>
					</tr>
					<tr>
						<td><img src="images/index_news%20bol.gif" id="dl_title__ctl4_Image1" border="0" />&nbsp; <a href="index.php?option=com_content&amp;task=view&amp;id=21&amp;Itemid=57"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff">New Hunt 52 boat is available for market now...</span></span></span></u></span></a><span style="font-family: 新細明體"> <span><br />
						</span></span></td>
					</tr>
					<tr>
						<td><a href="index.php?option=com_content&amp;task=view&amp;id=23&amp;Itemid=59"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff"></span></span></span></u></span></a><br />
						</td>
					</tr>
					<tr>
						<td><img src="images/index_news%20bol.gif" id="dl_title__ctl6_Image1" border="0" />&nbsp; <a href="index.php?option=com_content&amp;task=view&amp;id=23&amp;Itemid=59"><span style="color: #212e3b"><u><span style="color: #0000ff"><span style="color: #000000"><span style="color: #0000ff">GLOBALarrow 68 Engine Room...</span></span></span></u></span></a></td>
					</tr>
					<tr>
						<td>&nbsp;</td>
					</tr>
				</tbody>
			</table>
			</td>
		</tr>
	</tbody>
</table>

			</td>
		</tr>
		
		</table>

		<span class="article_seperator">&nbsp;</span>

		                    
<table width="100%" border="0" cellspacing="0" cellpadding="0">
		<tr height="20">
							<td bgcolor="94b4ca" width="60%" valign="middle" height="20">
								<div id="copyright" align="right">
									<p align="center" class="smalldark">
									Copyright &copy; 2012 Global Yacht Builders 宏海遊艇股份有限公司. All rights reserved <a href="http://www.creatidea.com.tw">Creatidea Co. Ltd.</a>									.</p>
							  </div>
		  </td>
		  </tr>
		</table>
				</td>
  </tr>
</table>
</body>
</html><!-- 1341508428 -->