//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)mastermiro2.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".mastermiro2_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#000000;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".mastermiro2_plain, a.mastermiro2_plain:link, a.mastermiro2_plain:visited{text-align:left;background-color:#000000;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:3px 0px 3px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("a.mastermiro2_plain:hover, a.mastermiro2_plain:active{background-color:#fed100;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:3px 0px 3px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0xfed100;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("mastermiro2_left.gif",39,36,2,0,0)
mainMenuItem("mastermiro2_b1",".gif",39,127,loc+"homepage.html","","Home Page",2,2,"mastermiro2_plain");
mainMenuItem("mastermiro2_b2",".gif",39,127,"javascript:;","","Featured Artist",2,2,"mastermiro2_plain");
mainMenuItem("mastermiro2_b3",".gif",39,127,"javascript:;","","Live Shows",2,2,"mastermiro2_plain");
mainMenuItem("mastermiro2_b4",".gif",39,127,"javascript:;","","Video",2,2,"mastermiro2_plain");
mainMenuItem("mastermiro2_b5",".gif",39,127,loc+"contact.html","","Contact Us",2,2,"mastermiro2_plain");
mainMenuItem("mastermiro2_b6",".gif",39,127,"javascript:;","","Partners",2,2,"mastermiro2_plain");
endMainMenu("mastermiro2_right.gif",39,36)

startSubmenu("mastermiro2_b6","mastermiro2_menu",173);
submenuItem("Our Friends and Partners",loc+"partners.html","","mastermiro2_plain");
endSubmenu("mastermiro2_b6");

startSubmenu("mastermiro2_b5","mastermiro2_menu",127);
submenuItem("Contact Info",loc+"contact.html","","mastermiro2_plain");
endSubmenu("mastermiro2_b5");

startSubmenu("mastermiro2_b4","mastermiro2_menu",127);
submenuItem("You Tube",loc+"yout.html","","mastermiro2_plain");
endSubmenu("mastermiro2_b4");

startSubmenu("mastermiro2_b3","mastermiro2_menu",127);
submenuItem("Bipolarific Live",loc+"live.html","","mastermiro2_plain");
endSubmenu("mastermiro2_b3");

startSubmenu("mastermiro2_b2","mastermiro2_menu",127);
submenuItem("Uncle E",loc+"bio1.html","","mastermiro2_plain");
submenuItem("Cuzin Mann",loc+"bio2.html","","mastermiro2_plain");
submenuItem("Slim Boogie",loc+"bio3.html","","mastermiro2_plain");
submenuItem("Tony DiDonna",loc+"bio4.html","","mastermiro2_plain");
submenuItem("Joe Allen",loc+"bio5.html","","mastermiro2_plain");
submenuItem("Tony Rodgers",loc+"bio6.html","","mastermiro2_plain");
endSubmenu("mastermiro2_b2");

startSubmenu("mastermiro2_b1","mastermiro2_menu",139);
submenuItem("www.bipolarific.com",loc+"homepage.html","","mastermiro2_plain");
endSubmenu("mastermiro2_b1");

loc="";
