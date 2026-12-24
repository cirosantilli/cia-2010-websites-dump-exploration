//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)calibrate.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".calibrate_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#985505;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".calibrate_plain, a.calibrate_plain:link, a.calibrate_plain:visited{text-align:left;background-color:#985505;color:#f8a33d;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:10pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("a.calibrate_plain:hover, a.calibrate_plain:active{background-color:#cbaa82;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:10pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0xcbaa82;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("calibrate_left.gif",17,42,2,0,0)
mainMenuItem("calibrate_b1",".gif",17,123,loc+"homepage.html","","Home Page",2,2,"calibrate_plain");
mainMenuItem("calibrate_b2",".gif",18,123,"javascript:;","","About OSIA",2,2,"calibrate_plain");
mainMenuItem("calibrate_b3",".gif",18,123,"javascript:;","","Membership",2,2,"calibrate_plain");
mainMenuItem("calibrate_b4",".gif",17,123,"javascript:;","","Events",2,2,"calibrate_plain");
mainMenuItem("calibrate_b5",".gif",18,123,"javascript:;","","Charity",2,2,"calibrate_plain");
mainMenuItem("calibrate_b6",".gif",17,123,"javascript:;","","Heritage",2,2,"calibrate_plain");
mainMenuItem("calibrate_b7",".gif",17,123,"javascript:;","","Contact ",2,2,"calibrate_plain");
mainMenuItem("calibrate_b8",".gif",18,123,"javascript:;","","Hall Rental",2,2,"calibrate_plain");
endMainMenu("calibrate_right.gif",17,42)

startSubmenu("calibrate_b8","calibrate_menu",123);
submenuItem("Hall Rental Info",loc+"hall.html","","calibrate_plain");
endSubmenu("calibrate_b8");

startSubmenu("calibrate_b7","calibrate_menu",123);
submenuItem("Contact Info",loc+"contact.html","","calibrate_plain");
endSubmenu("calibrate_b7");

startSubmenu("calibrate_b6","calibrate_menu",123);
submenuItem("Our Heritage",loc+"heritage.html","","calibrate_plain");
submenuItem("Italian Food",loc+"food.html","","calibrate_plain");
endSubmenu("calibrate_b6");

startSubmenu("calibrate_b5","calibrate_menu",123);
submenuItem("Charities",loc+"charity.html","","calibrate_plain");
submenuItem("Scholarships",loc+"scholars.html","","calibrate_plain");
endSubmenu("calibrate_b5");

startSubmenu("calibrate_b4","calibrate_menu",130);
submenuItem("News and Events",loc+"events.html","","calibrate_plain");
submenuItem("Photo Gallery",loc+"photogallery.html","","calibrate_plain");
endSubmenu("calibrate_b4");

startSubmenu("calibrate_b3","calibrate_menu",188);
submenuItem("How to Become a Member",loc+"membership.html","","calibrate_plain");
submenuItem("Officers ",loc+"osiaofficers.html","","calibrate_plain");
submenuItem("News About Our Members",loc+"membernews.html","","calibrate_plain");
endSubmenu("calibrate_b3");

startSubmenu("calibrate_b2","calibrate_menu",162);
submenuItem("Who We Are",loc+"aboutus.html","","calibrate_plain");
submenuItem("National Headquarters",loc+"national.html","","calibrate_plain");
endSubmenu("calibrate_b2");

startSubmenu("calibrate_b1","calibrate_menu",206);
submenuItem("www.Osiagdannunzio321.org",loc+"homepage.html","","calibrate_plain");
submenuItem("Gabriele D'Annunzio",loc+"gdbio.html","","calibrate_plain");
endSubmenu("calibrate_b1");

loc="";
