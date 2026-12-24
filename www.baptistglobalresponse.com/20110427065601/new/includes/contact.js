if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)nav.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".nav_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#121111;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".nav_plain, a.nav_plain:link, a.nav_plain:visited{text-align:left;background-color:#121111;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:2px 0px 2px 0px;cursor:hand;display:block;font-size:11pt;font-family:Times New Roman;}");
document.write("a.nav_plain:hover, a.nav_plain:active{background-color:#ffd200;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:2px 0px 2px 0px;cursor:hand;display:block;font-size:11pt;font-family:Times New Roman;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0x8cc5d5;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("",0,0,2,0,0)
mainMenuItem("images/index_27",".gif",46,109,"contact.php","","Contact Us",2,2,"nav_plain");
endMainMenu("",0,0);

//startSubmenu("images/index_24","nav_menu",170);
//submenuItem("&nbsp;General Info","contactInfo.php","","nav_plain");
//submenuItem("&nbsp;Sub-Saharan Africa","contactAfrica.php","","nav_plain");
//submenuItem("&nbsp;Europe & Middle East","contactEurope.php","","nav_plain");
//submenuItem("&nbsp;Central & Southern Asia","contactAsia.php","","nav_plain");
//submenuItem("&nbsp;Americas","contactAmericas.php","","nav_plain");
//submenuItem("&nbsp;Asia Rim","contactAsiaRim.php","","nav_plain");
//submenuItem("&nbsp;Headquarters - Singapore","contactSingapore.php","","nav_plain");
//endSubmenu("images/index_24");

loc="";
