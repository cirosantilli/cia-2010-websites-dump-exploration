//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)cutback.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".cutback_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#787e81;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".cutback_plain, a.cutback_plain:link, a.cutback_plain:visited{text-align:left;background-color:#787e81;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("a.cutback_plain:hover, a.cutback_plain:active{background-color:#ffd100;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0xffd100;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("cutback_top.gif",80,189,1,0,0)
mainMenuItem("cutback_b1",".gif",29,189,loc+"homepage.html","","Home Page",1,2,"cutback_plain");
mainMenuItem("cutback_b2",".gif",29,189,"javascript:;","","Merchants Association",1,2,"cutback_plain");
mainMenuItem("cutback_b3",".gif",29,189,"javascript:;","","Merchant Members",1,2,"cutback_plain");
mainMenuItem("cutback_b4",".gif",29,189,"javascript:;","","Events",1,2,"cutback_plain");
mainMenuItem("cutback_b5",".gif",29,189,"javascript:;","","Directions",1,2,"cutback_plain");
endMainMenu("cutback_bottom.gif",80,189)

startSubmenu("cutback_b5","cutback_menu",126);
submenuItem("Map and Directions",loc+"directions.html","","cutback_plain");
endSubmenu("cutback_b5");

startSubmenu("cutback_b4","cutback_menu",130);
submenuItem("Hamburg St. Events",loc+"events.html","","cutback_plain");
submenuItem("News",loc+"news.html","","cutback_plain");
endSubmenu("cutback_b4");

startSubmenu("cutback_b3","cutback_menu",140);
submenuItem("Association Members",loc+"merchants_corner.html","","cutback_plain");
endSubmenu("cutback_b3");

startSubmenu("cutback_b2","cutback_menu",123);
submenuItem("Mission Statement",loc+"mission.html","","cutback_plain");
submenuItem("Meeting Schedule",loc+"meeting.html","","cutback_plain");
endSubmenu("cutback_b2");

startSubmenu("cutback_b1","cutback_menu",233);
submenuItem("Hamburgstmerchantsassociation.com",loc+"homepage.html","","cutback_plain");
endSubmenu("cutback_b1");

loc="";
