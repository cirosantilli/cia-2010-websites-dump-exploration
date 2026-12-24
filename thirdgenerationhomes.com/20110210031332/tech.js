//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)tech.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".tech_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#98b3da;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".tech_plain, a.tech_plain:link, a.tech_plain:visited{text-align:left;background-color:#98b3da;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;font-weight:bold;}");
document.write("a.tech_plain:hover, a.tech_plain:active{background-color:#ffd500;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;font-weight:bold;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0xffd500;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("tech_left.gif",29,1,2,0,0)
mainMenuItem("tech_b1",".gif",29,141,"javascript:;","","Real Estate Services",2,2,"tech_plain");
mainMenuItem("tech_b2",".gif",29,141,"javascript:;","","Building Green",2,2,"tech_plain");
mainMenuItem("tech_b3",".gif",29,141,"javascript:;","","Calendar",2,2,"tech_plain");
mainMenuItem("tech_b4",".gif",29,141,"javascript:;","","Credit Card",2,2,"tech_plain");
mainMenuItem("tech_b5",".gif",29,141,"javascript:;","","For Sale",2,2,"tech_plain");
mainMenuItem("tech_b6",".gif",29,141,"javascript:;","","Testimonials",2,2,"tech_plain");
mainMenuItem("tech_b7",".gif",29,141,"javascript:;","","Contact Us",2,2,"tech_plain");
endMainMenu("tech_right.gif",29,1)

startSubmenu("tech_b7","tech_menu",141);
submenuItem("Contact Info",loc+"contact.html","","tech_plain");
submenuItem("Company Bio",loc+"bio.html","","tech_plain");
endSubmenu("tech_b7");

startSubmenu("tech_b6","tech_menu",141);
submenuItem("Testimonials",loc+"test.html","","tech_plain");
endSubmenu("tech_b6");

startSubmenu("tech_b5","tech_menu",141);
submenuItem("For Sale",loc+"4sale.html","","tech_plain");
endSubmenu("tech_b5");

startSubmenu("tech_b4","tech_menu",141);
submenuItem("Credit Card",loc+"credit.html","","tech_plain");
endSubmenu("tech_b4");

startSubmenu("tech_b3","tech_menu",141);
submenuItem("Calendar ",loc+"schedule.html","","tech_plain");
endSubmenu("tech_b3");

startSubmenu("tech_b2","tech_menu",141);
submenuItem("Building Green",loc+"design.html","","tech_plain");
endSubmenu("tech_b2");

startSubmenu("tech_b1","tech_menu",171);
submenuItem("Steps to Buying a Home",loc+"realestate.html","","tech_plain");
submenuItem("Steps to Selling a Home",loc+"selling.html","","tech_plain");
submenuItem("Documents",loc+"legal.html","","tech_plain");
endSubmenu("tech_b1");

loc="";
