
if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML;var ml=tt.match(/["']([^'"]*)clearlake5.js["']/i);if(ml && ml.length > 1) loc=ml[1];}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".clearlake5_menu {z-index:999;border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#9d9d9d;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write(".clearlake5_plain, a.clearlake5_plain:link, a.clearlake5_plain:visited{text-align:left;background-color:#9d9d9d;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Times New Roman, Times, serif;font-weight:bold;}");
document.write("a.clearlake5_plain:hover, a.clearlake5_plain:active{background-color:#8593b6;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Times New Roman, Times, serif;font-weight:bold;}");
document.write("a.clearlake5_l:link, a.clearlake5_l:visited{text-align:left;background:#9d9d9d url("+loc+"clearlake5_l.gif) no-repeat right;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Times New Roman, Times, serif;font-weight:bold;}");
document.write("a.clearlake5_l:hover, a.clearlake5_l:active{background:#8593b6 url("+loc+"clearlake5_l2.gif) no-repeat right;color: #000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:4px 0px 4px 0px;cursor:hand;display:block;font-size:10pt;font-family:Times New Roman, Times, serif;font-weight:bold;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0x8593b6;
if(typeof(frames)=="undefined"){var frames=0;}

startMainMenu("",0,0,2,2,0)
mainMenuItem("clearlake5_b1",".gif",17,92,loc+"mg_mission.htm","","Our Mission",2,2,"clearlake5_plain");
mainMenuItem("clearlake5_b2",".gif",17,92,loc+"mg_bio.htm","","About Us",2,2,"clearlake5_plain");
mainMenuItem("clearlake5_b3",".gif",17,92,"javascript:;","","Solutions",2,2,"clearlake5_plain");
mainMenuItem("clearlake5_b4",".gif",17,92,loc+"mg_strategicpartner.htm",""," Partner",2,2,"clearlake5_plain");
mainMenuItem("clearlake5_b5",".gif",17,92,loc+"mg_contactus.htm","","Contact Us",2,2,"clearlake5_plain");
mainMenuItem("clearlake5_b6",".gif",17,92,"javascript:;","","Home Page",2,2,"clearlake5_plain");
endMainMenu("",0,0);

startSubmenu("clearlake5_b6","clearlake5_menu",100);
submenuItem("Muellergrp.com",loc+"homepage.html","","clearlake5_plain");
endSubmenu("clearlake5_b6");

startSubmenu("clearlake5_b5","clearlake5_menu",114);
submenuItem("How To Contact Us",loc+"mg_contactus.htm","","clearlake5_plain");
endSubmenu("clearlake5_b5");

startSubmenu("clearlake5_b4","clearlake5_menu",111);
submenuItem("Meet Our Partner",loc+"mg_strategicpartner.htm","","clearlake5_plain");
endSubmenu("clearlake5_b4");

startSubmenu("clearlake5_b3_8","clearlake5_menu",169);
submenuItem("Coaching",loc+"mg_coaching.htm","","clearlake5_plain");
submenuItem("Career Succession Planning",loc+"mg_successionplan.htm","","clearlake5_plain");
endSubmenu("clearlake5_b3_8");

startSubmenu("clearlake5_b3_7","clearlake5_menu",118);
submenuItem("Team Analysis",loc+"mg_teamanalysis.htm","","clearlake5_plain");
submenuItem("Team Compatibility",loc+"mg_teamcompat.htm","","clearlake5_plain");
endSubmenu("clearlake5_b3_7");

startSubmenu("clearlake5_b3_6","clearlake5_menu",85);
submenuItem("Job matching",loc+"mg_jobmatch.htm","","clearlake5_plain");
submenuItem("Interviewing",loc+"mg_interview.htm","","clearlake5_plain");
endSubmenu("clearlake5_b3_6");

startSubmenu("clearlake5_b3_2","clearlake5_menu",135);
submenuItem("Engagement",loc+"mg_engagement.htm","","clearlake5_plain");
submenuItem("Performance Indicator",loc+"mg_performance.htm","","clearlake5_plain");
endSubmenu("clearlake5_b3_2");

startSubmenu("clearlake5_b3","clearlake5_menu",183);
submenuItem("Excellent Customer Service",loc+"mg_customerserv.htm","","clearlake5_plain");
mainMenuItem("clearlake5_b3_2","Elite Performance",0,0,"javascript:;","","",1,1,"clearlake5_l");
submenuItem("Integrity and  Reliability",loc+"mg_integrity.htm","","clearlake5_plain");
submenuItem("Leadership Development",loc+"mg_leadershipdevelopment.htm","","clearlake5_plain");
submenuItem("Sales Growth",loc+"mg_salesgrowth.htm","","clearlake5_plain");
mainMenuItem("clearlake5_b3_6","Smart Hiring",0,0,"javascript:;","","",1,1,"clearlake5_l");
mainMenuItem("clearlake5_b3_7","Teamwork",0,0,"javascript:;","","",1,1,"clearlake5_l");
mainMenuItem("clearlake5_b3_8","Training and Development",0,0,"javascript:;","","",1,1,"clearlake5_l");
endSubmenu("clearlake5_b3");

startSubmenu("clearlake5_b2","clearlake5_menu",117);
submenuItem("Meet Scott Mueller",loc+"mg_bio.htm","","clearlake5_plain");
endSubmenu("clearlake5_b2");

startSubmenu("clearlake5_b1","clearlake5_menu",217);
submenuItem("Mueller Group International Mission ",loc+"mg_mission.htm","","clearlake5_plain");
endSubmenu("clearlake5_b1");

loc="";
