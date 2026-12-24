//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)berkeley.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".berkeley_menu {z-index:999;border-color:#ffffff;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#655246;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".berkeley_plain, a.berkeley_plain:link, a.berkeley_plain:visited{text-align:left;background-color:#655246;color:#ffffff;text-decoration:none;border-color:#ffffff;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:3px 0px 3px 0px;cursor:hand;display:block;font-size:8pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("a.berkeley_plain:hover, a.berkeley_plain:active{background-color:#126499;color:#ffffff;text-decoration:none;border-color:#ffffff;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:3px 0px 3px 0px;cursor:hand;display:block;font-size:8pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0xffffff;
var bc=0x126499;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("",0,0,2,0,0)
mainMenuItem("berkeley_b1",".gif",20,134,loc+"homepage.html","","Home Page",2,2,"berkeley_plain");
mainMenuItem("berkeley_b2",".gif",20,134,"javascript:;","","Specials",2,2,"berkeley_plain");
mainMenuItem("berkeley_b3",".gif",20,134,"javascript:;","","Specialty Items",2,2,"berkeley_plain");
mainMenuItem("berkeley_b4",".gif",20,134,"javascript:;","","Lawn And Garden",2,2,"berkeley_plain");
mainMenuItem("berkeley_b5",".gif",20,134,"javascript:;","","Pool Items",2,2,"berkeley_plain");
mainMenuItem("berkeley_b6",".gif",20,134,"javascript:;","","Woodworking",2,2,"berkeley_plain");
mainMenuItem("berkeley_b7",".gif",20,134,loc+"contact.html","","Contact Us",2,2,"berkeley_plain");
endMainMenu("",0,0);

startSubmenu("berkeley_b7","berkeley_menu",134);
submenuItem("Contact Info",loc+"contact.html","","berkeley_plain");
endSubmenu("berkeley_b7");

startSubmenu("berkeley_b6","berkeley_menu",134);
submenuItem("Woodworking",loc+"woodworking.html","","berkeley_plain");
endSubmenu("berkeley_b6");

startSubmenu("berkeley_b5","berkeley_menu",134);
submenuItem("Pool Items",loc+"poolitems1.html","","berkeley_plain");
endSubmenu("berkeley_b5");

startSubmenu("berkeley_b4","berkeley_menu",134);
submenuItem("Land And Garden",loc+"lawnNgarden.html","","berkeley_plain");
endSubmenu("berkeley_b4");

startSubmenu("berkeley_b3","berkeley_menu",134);
submenuItem("Hard to Find Items",loc+"hard2find.html","","berkeley_plain");
submenuItem("Electrical",loc+"electrical.html","","berkeley_plain");
submenuItem("Plumbing",loc+"plumbing.html","","berkeley_plain");
submenuItem("Painting Supplies",loc+"paint.html","","berkeley_plain");
endSubmenu("berkeley_b3");

startSubmenu("berkeley_b2","berkeley_menu",134);
submenuItem("Everyday Specials",loc+"everyday1.html","","berkeley_plain");
submenuItem("Monthly Specials",loc+"specials.html","","berkeley_plain");
submenuItem("Close Out Items",loc+"close.html","","berkeley_plain");
endSubmenu("berkeley_b2");

startSubmenu("berkeley_b1","berkeley_menu",170);
submenuItem("www.carmanhardware.com",loc+"homepage.html","","berkeley_plain");
endSubmenu("berkeley_b1");

loc="";
