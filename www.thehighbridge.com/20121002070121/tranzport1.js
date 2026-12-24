//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)tranzport1.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".tranzport1_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#7a7564;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".tranzport1_plain, a.tranzport1_plain:link, a.tranzport1_plain:visited{text-align:left;background-color:#7a7564;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("a.tranzport1_plain:hover, a.tranzport1_plain:active{background-color:#f3e9c8;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0xf3e9c8;
if(typeof(frames)=="undefined"){var frames=3;if(frames>0)animate();}

startMainMenu("tranzport1_left.gif",37,18,2,0,0)
mainMenuItem("tranzport1_b1",".gif",37,101,"javascript:;","","Home",2,2,"tranzport1_plain");
mainMenuItem("tranzport1_b2",".gif",37,101,"javascript:;","","About Us",2,2,"tranzport1_plain");
mainMenuItem("tranzport1_b3",".gif",37,101,"javascript:;","","Our Belief",2,2,"tranzport1_plain");
mainMenuItem("tranzport1_b4",".gif",37,101,"javascript:;","","Ministries",2,2,"tranzport1_plain");
mainMenuItem("tranzport1_b5",".gif",37,101,"javascript:;","","FAQ",2,2,"tranzport1_plain");
mainMenuItem("tranzport1_b6",".gif",37,101,"javascript:;","","Contact Us",2,2,"tranzport1_plain");
mainMenuItem("tranzport1_b7",".gif",37,101,"javascript:;","","News Letter",2,2,"tranzport1_plain");
endMainMenu("tranzport1_right.gif",37,18)

startSubmenu("tranzport1_b7","tranzport1_menu",124);
submenuItem("Bridge News Letter",loc+"news.html","","tranzport1_plain");
endSubmenu("tranzport1_b7");

startSubmenu("tranzport1_b6","tranzport1_menu",101);
submenuItem("Contact Info",loc+"contact.html","","tranzport1_plain");
submenuItem("Directions ",loc+"map.html","","tranzport1_plain");
endSubmenu("tranzport1_b6");

startSubmenu("tranzport1_b5","tranzport1_menu",103);
submenuItem("What to expect",loc+"faq.html","","tranzport1_plain");
endSubmenu("tranzport1_b5");

startSubmenu("tranzport1_b4","tranzport1_menu",121);
submenuItem("Teen Ministries",loc+"teen.html","","tranzport1_plain");
submenuItem("Children Ministries",loc+"child.html","","tranzport1_plain");
submenuItem("Girls of Grace",loc+"girlsofgrace.html","","tranzport1_plain");
submenuItem("The MOB",loc+"thmob.html","","tranzport1_plain");
endSubmenu("tranzport1_b4");

startSubmenu("tranzport1_b3","tranzport1_menu",108);
submenuItem("What we believe",loc+"webelieve.html","","tranzport1_plain");
endSubmenu("tranzport1_b3");

startSubmenu("tranzport1_b2","tranzport1_menu",101);
submenuItem("About Us",loc+"aboutus.html","","tranzport1_plain");
endSubmenu("tranzport1_b2");

startSubmenu("tranzport1_b1","tranzport1_menu",101);
submenuItem("Home Page",loc+"homepage.html","","tranzport1_plain");
endSubmenu("tranzport1_b1");

loc="";
