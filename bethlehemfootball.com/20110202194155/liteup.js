//©Xara Ltd
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)liteup.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".liteup_menu {z-index:999;border-color:#ffffff;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#e10707;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".liteup_plain, a.liteup_plain:link, a.liteup_plain:visited{text-align:left;background-color:#e10707;color:#ffffff;text-decoration:none;border-color:#ffffff;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("a.liteup_plain:hover, a.liteup_plain:active{background-color:#ff7f00;color:#ffffff;text-decoration:none;border-color:#ffffff;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("a.liteup_l:link, a.liteup_l:visited{text-align:left;background:#e10707 url("+loc+"liteup_l.gif) no-repeat right;color:#ffffff;text-decoration:none;border-color:#ffffff;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("a.liteup_l:hover, a.liteup_l:active{background:#ff7f00 url("+loc+"liteup_l.gif) no-repeat right;color: #ffffff;text-decoration:none;border-color:#ffffff;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Arial, Helvetica, sans-serif;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0xffffff;
var bc=0xff7f00;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("liteup_left.gif",22,31,2,0,0)
mainMenuItem("liteup_b1",".gif",22,107,"javascript:;","","Alumni Center",2,2,"liteup_plain");
mainMenuItem("liteup_b2",".gif",22,107,"javascript:;","","Gridiron Club",2,2,"liteup_plain");
mainMenuItem("liteup_b3",".gif",22,107,"javascript:;","","Photos Gallery",2,2,"liteup_plain");
mainMenuItem("liteup_b4",".gif",22,107,"javascript:;","","End Zone",2,2,"liteup_plain");
mainMenuItem("liteup_b5",".gif",22,107,"javascript:;","","Rosters",2,2,"liteup_plain");
mainMenuItem("liteup_b6",".gif",22,107,"javascript:;","","Schedules",2,2,"liteup_plain");
mainMenuItem("liteup_b7",".gif",22,107,"javascript:;","","Home Page",2,2,"liteup_plain");
endMainMenu("liteup_right.gif",22,31)

startSubmenu("liteup_b7","liteup_menu",151);
submenuItem("BethlehemFootball.com",loc+"homepage.html","","liteup_plain");
endSubmenu("liteup_b7");

startSubmenu("liteup_b6_1","liteup_menu",72);
submenuItem("Varsity",loc+"bc_varschedule.html","","liteup_plain");
submenuItem("JV",loc+"bc_jvschedule.html","","liteup_plain");
submenuItem("Freshmen",loc+"bc_freshschedule.html","","liteup_plain");
submenuItem("Modified",loc+"bc_modschedule.html","","liteup_plain");
endSubmenu("liteup_b6_1");

startSubmenu("liteup_b6","liteup_menu",107);
mainMenuItem("liteup_b6_1","Schedules",0,0,loc+"bc_varschedule.html","","",1,1,"liteup_l");
submenuItem("Directions",loc+"bc_directions.html","","liteup_plain");
endSubmenu("liteup_b6");

startSubmenu("liteup_b5","liteup_menu",107);
submenuItem("Varsity  ",loc+"bc_varroster.html","","liteup_plain");
submenuItem("Junior Varsity ",loc+"bc_jvroster.html","","liteup_plain");
submenuItem("Freshmen",loc+"bc_freshroster.html","","liteup_plain");
submenuItem("Modified",loc+"bc_modroster.html","","liteup_plain");
endSubmenu("liteup_b5");

startSubmenu("liteup_b4","liteup_menu",107);
submenuItem("Game  Results",loc+"bc_scoreboard.html","","liteup_plain");
submenuItem("Parent Info",loc+"bc_endzone.html","","liteup_plain");
endSubmenu("liteup_b4");

startSubmenu("liteup_b3","liteup_menu",107);
submenuItem("Photos",loc+"bc_photos.html","","liteup_plain");
submenuItem("Archive Photos",loc+"bc_Archivephotos.html","","liteup_plain");
endSubmenu("liteup_b3");

startSubmenu("liteup_b2","liteup_menu",129);
submenuItem("Booster Club News",loc+"bc_booster.html","","liteup_plain");
submenuItem("Forms To Download",loc+"bc_forms.html","","liteup_plain");
endSubmenu("liteup_b2");

startSubmenu("liteup_b1","liteup_menu",137);
submenuItem("Where Are They Now",loc+"alumni.html","","liteup_plain");
endSubmenu("liteup_b1");

loc="";
