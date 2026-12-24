//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)point2.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".point2_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#98b3da;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".point2_plain, a.point2_plain:link, a.point2_plain:visited{text-align:left;background-color:#98b3da;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("a.point2_plain:hover, a.point2_plain:active{background-color:#98b3da;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("a.point2_l:link, a.point2_l:visited{text-align:left;background:#98b3da url("+loc+"point2_l.gif) no-repeat right;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("a.point2_l:hover, a.point2_l:active{background:#98b3da url("+loc+"point2_l.gif) no-repeat right;color: #000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:1px 0px 1px 0px;cursor:hand;display:block;font-size:9pt;font-family:Verdana, Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0x98b3da;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("",0,0,2,9,0)
mainMenuItem("point2_b1",".gif",12,125,loc+"homepage.html","","Home Page",2,2,"point2_plain");
mainMenuItem("point2_b2",".gif",12,125,"javascript:;","","Construction",2,2,"point2_plain");
mainMenuItem("point2_b3",".gif",12,125,"javascript:;","","Landscape",2,2,"point2_plain");
mainMenuItem("point2_b4",".gif",12,147,"javascript:;","","Concrete Countertops",2,2,"point2_plain");
mainMenuItem("point2_b5",".gif",12,125,"javascript:;","","Investments",2,2,"point2_plain");
mainMenuItem("point2_b6",".gif",12,125,"javascript:;","","Excavation",2,2,"point2_plain");
mainMenuItem("point2_b7",".gif",12,125,"javascript:;","","Handy Man",2,2,"point2_plain");
endMainMenu("",0,0);

startSubmenu("point2_b7","point2_menu",133);
submenuItem("Handy Man Service",loc+"handyman.html","","point2_plain");
endSubmenu("point2_b7");

startSubmenu("point2_b6","point2_menu",125);
submenuItem("Excavation",loc+"excavation.html","","point2_plain");
endSubmenu("point2_b6");

startSubmenu("point2_b5","point2_menu",125);
submenuItem("Investments",loc+"investments.html","","point2_plain");
endSubmenu("point2_b5");

startSubmenu("point2_b4","point2_menu",154);
submenuItem("Concrete Countertops",loc+"countertops.html","","point2_plain");
endSubmenu("point2_b4");

startSubmenu("point2_b3","point2_menu",125);
submenuItem("Landscape",loc+"Landscape.html","","point2_plain");
submenuItem("Tree Service",loc+"tree.html","","point2_plain");
endSubmenu("point2_b3");

startSubmenu("point2_b2_5","point2_menu",174);
submenuItem("Schedule A",loc+"scheduleA.html","","point2_plain");
submenuItem("Upgrades",loc+"upgrades.html","","point2_plain");
submenuItem("New Construction Photos",loc+"newconstructionphotos.html","","point2_plain");
endSubmenu("point2_b2_5");

startSubmenu("point2_b2","point2_menu",166);
submenuItem("Remodels",loc+"remodel.html","","point2_plain");
submenuItem("Basement/Additions",loc+"basement.html","","point2_plain");
submenuItem("Roofing/Siding/Decks",loc+"roof.html","","point2_plain");
submenuItem("Kitchen/Baths",loc+"kitchen.html","","point2_plain");
mainMenuItem("point2_b2_5","New Construction ",0,0,"javascript:;","","",1,1,"point2_l");
endSubmenu("point2_b2");

startSubmenu("point2_b1","point2_menu",220);
submenuItem("www.thirdgenerationhomes.com",loc+"homepage.html","","point2_plain");
submenuItem("Company Bio",loc+"bio.html","","point2_plain");
endSubmenu("point2_b1");

loc="";
