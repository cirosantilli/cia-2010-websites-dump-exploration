//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)digital.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".digital_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#495e71;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".digital_plain, a.digital_plain:link, a.digital_plain:visited{text-align:left;background-color:#495e71;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:6px 0px 6px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("a.digital_plain:hover, a.digital_plain:active{background-color:#6c8ca7;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:6px 0px 6px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0x6c8ca7;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("digital_left.gif",30,2,2,0,0)
mainMenuItem("digital_b1",".gif",30,149,"javascript:;","","Home",2,2,"digital_plain");
mainMenuItem("digital_b2",".gif",30,149,"javascript:;","","About Us",2,2,"digital_plain");
mainMenuItem("digital_b3",".gif",30,149,"javascript:;","","Product List",2,2,"digital_plain");
mainMenuItem("digital_b4",".gif",30,149,"javascript:;","","Shop Our Store",2,2,"digital_plain");
mainMenuItem("digital_b5",".gif",30,149,"javascript:;","","Contact Us",2,2,"digital_plain");
endMainMenu("digital_right.gif",30,2)

startSubmenu("digital_b5","digital_menu",149);
submenuItem("Contact Info",loc+"contact.html","","digital_plain");
endSubmenu("digital_b5");

startSubmenu("digital_b4","digital_menu",149);
submenuItem("Directions",loc+"directions.html","","digital_plain");
endSubmenu("digital_b4");

startSubmenu("digital_b3","digital_menu",176);
submenuItem("Sausage Products",loc+"product.html","","digital_plain");
submenuItem("Cheese and Daily Products ",loc+"product1.html","","digital_plain");
endSubmenu("digital_b3");

startSubmenu("digital_b2","digital_menu",149);
submenuItem("Our Store",loc+"about.html","","digital_plain");
endSubmenu("digital_b2");

startSubmenu("digital_b1","digital_menu",149);
submenuItem("Garofalo Co.",loc+"homepage.html","","digital_plain");
endSubmenu("digital_b1");

loc="";
