if(typeof(loc)=="undefined"||loc==""){var loc="";if(document.body&&document.body.innerHTML){var tt=document.body.innerHTML.toLowerCase();var last=tt.indexOf("mainmenu.js\"");if(last>0){var first=tt.lastIndexOf("\"",last);if(first>0&&first<last)loc=document.body.innerHTML.substr(first+1,last-first-1);}}}

var bd=0
document.write("<style type=\"text/css\">");
document.write("\n<!--\n");
document.write(".mainmenu_menu {border-color:#000000;border-style:solid;border-width:"+bd+"px 0px "+bd+"px 0px;background-color:#999999;position:absolute;left:0px;top:0px;visibility:hidden;}");
document.write("a.mainmenu_plain:link, a.mainmenu_plain:visited{text-align:left;background-color:#999999;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:2px 0px 2px 0px;cursor:hand;display:block;font-size:8pt;font-family:Arial, Helvetica, sans-serif;font-weight:bold;}");
document.write("a.mainmenu_plain:hover, a.mainmenu_plain:active{background-color:#ff0033;color:#000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:2px 0px 2px 0px;cursor:hand;display:block;font-size:8pt;font-family:Arial, Helvetica, sans-serif;font-weight:bold;}");
document.write("a.mainmenu_l:link, a.mainmenu_l:visited{text-align:left;background:#999999 url("+loc+"mainmenu_l.gif) no-repeat right;color:#ffffff;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:2px 0px 2px 0px;cursor:hand;display:block;font-size:8pt;font-family:Arial, Helvetica, sans-serif;font-weight:bold;}");
document.write("a.mainmenu_l:hover, a.mainmenu_l:active{background:#ff0033 url("+loc+"mainmenu_l2.gif) no-repeat right;color: #000000;text-decoration:none;border-color:#000000;border-style:solid;border-width:0px "+bd+"px 0px "+bd+"px;padding:2px 0px 2px 0px;cursor:hand;display:block;font-size:8pt;font-family:Arial, Helvetica, sans-serif;font-weight:bold;}");
document.write("\n-->\n");
document.write("</style>");

var fc=0x000000;
var bc=0xff0033;
if(typeof(frames)=="undefined"){var frames=4;if(frames>0)animate();}

startMainMenu("",0,0,2,0,0)
mainMenuItem("mainmenu_b1",".png",26,146,"http://www.axssystems.com/index.html","","home",2,2,"mainmenu_plain");
mainMenuItem("mainmenu_b2",".png",26,146,"http://www.axssystems.com/overview.html","","overview",2,2,"mainmenu_plain");
mainMenuItem("mainmenu_b3",".png",26,146,"http://www.axssystems.com/services.html","","services",2,2,"mainmenu_plain");
mainMenuItem("mainmenu_b4",".png",26,146,"http://www.axssystems.com/products/index.html","","products",2,2,"mainmenu_plain");
mainMenuItem("mainmenu_b5",".png",26,146,"http://www.axssystems.com/facts.html","","fun",2,2,"mainmenu_plain");
mainMenuItem("mainmenu_b6",".png",26,146,"http://www.axssystems.com/links.html","","links",2,2,"mainmenu_plain");
mainMenuItem("mainmenu_b7",".png",26,146,"http://www.axssystems.com/contact.html","","contact",2,2,"mainmenu_plain");
endMainMenu("",0,0);

startSubmenu("mainmenu_b4_7","mainmenu_menu",41);
submenuItem("Vcr's","http://www.axssystems.com/products/cctv/vcrs.html","","mainmenu_plain");
submenuItem("IPTV","http://www.axssystems.com/products/cctv/iptv.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_7");

startSubmenu("mainmenu_b4_6","mainmenu_menu",78);
submenuItem("Biometric ID","http://www.axssystems.com/products/safes/biometricid.html","","mainmenu_plain");
submenuItem("Pin Lock","http://www.axssystems.com/products/safes/pinlock.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_6");

startSubmenu("mainmenu_b4_5","mainmenu_menu",162);
submenuItem("Fingerprint based systems","http://www.axssystems.com/products/access_control_systems/fingerprintbased.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_5");

startSubmenu("mainmenu_b4_4","mainmenu_menu",162);
submenuItem("Electronic Locks","http://www.axssystems.com/products/locks/electronic_locks.html","","mainmenu_plain");
submenuItem("Mortise Locks","http://www.axssystems.com/products/locks/mortise_locks.html","","mainmenu_plain");
submenuItem("Multi-Point Locks","http://www.axssystems.com/products/locks/multipoint_locks.html","","mainmenu_plain");
submenuItem("C-Series Padlocks","http://www.axssystems.com/products/locks/c-series_padlocks.html","","mainmenu_plain");
submenuItem("Fingerprint based systems","http://www.axssystems.com/products/locks/fingerprintbased.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_4");

startSubmenu("mainmenu_b4_3","mainmenu_menu",134);
submenuItem("Motion Detectors","http://www.axssystems.com/products/alarm_systems/motion_detectors.html","","mainmenu_plain");
submenuItem("Key Pads","http://www.axssystems.com/products/alarm_systems/keypads.html","","mainmenu_plain");
submenuItem("Sirens Sounders","http://www.axssystems.com/products/alarm_systems/siren_sounders.html","","mainmenu_plain");
submenuItem("Digital Video Recorder","http://www.axssystems.com/products/alarm_systems/digital_video_recorders.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_3");

startSubmenu("mainmenu_b4_2","mainmenu_menu",174);
submenuItem("Electronic Gates","http://www.axssystems.com/products/security_gates/electronicgates.html","","mainmenu_plain");
submenuItem("Arm Barriers","http://www.axssystems.com/products/security_gates/barrierarm.html","","mainmenu_plain");
submenuItem("Sliding Doors","http://www.axssystems.com/products/security_gates/sliding.html","","mainmenu_plain");
submenuItem("Front / Back Gates","http://www.axssystems.com/products/security_gates/frontgate.html","","mainmenu_plain");
submenuItem("Iron & Wood Combined Gates","http://www.axssystems.com/products/security_gates/ironwoodgates.html","","mainmenu_plain");
submenuItem("Garage Gates","http://www.axssystems.com/products/security_gates/garagegates.html","","mainmenu_plain");
submenuItem("Poles","http://www.axssystems.com/products/security_gates/poles.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_2");

startSubmenu("mainmenu_b4_1","mainmenu_menu",103);
submenuItem("Cameras","http://www.axssystems.com/products/security_camera_systems/cameras.html","","mainmenu_plain");
submenuItem("Hidden Cameras","http://www.axssystems.com/products/security_camera_systems/hidden_cameras.html","","mainmenu_plain");
submenuItem("Monitors","http://www.axssystems.com/products/security_camera_systems/monitors.html","","mainmenu_plain");
endSubmenu("mainmenu_b4_1");

startSubmenu("mainmenu_b4","mainmenu_menu",175);
mainMenuItem("mainmenu_b4_1","Security Camera Systems",0,0,"http://www.axssystems.com/products/security_camera_systems/index.html","","",1,1,"mainmenu_l");
mainMenuItem("mainmenu_b4_2","Security Gates",0,0,"http://www.axssystems.com/products/security_gates/index.html","","",1,1,"mainmenu_l");
mainMenuItem("mainmenu_b4_3","Alarm Systems ",0,0,"http://www.axssystems.com/products/alarm_systems/index.html","","",1,1,"mainmenu_l");
mainMenuItem("mainmenu_b4_4","Locks",0,0,"http://www.axssystems.com/products/locks/index.html","","",1,1,"mainmenu_l");
mainMenuItem("mainmenu_b4_5","Access Control systems",0,0,"http://www.axssystems.com/products/access_control_systems/index.html","","",1,1,"mainmenu_l");
mainMenuItem("mainmenu_b4_6","Safes",0,0,"http://www.axssystems.com/products/safes/index.html","","",1,1,"mainmenu_l");
mainMenuItem("mainmenu_b4_7","CCTV",0,0,"http://www.axssystems.com/products/cctv/index.html","","",1,1,"mainmenu_l");
endSubmenu("mainmenu_b4");

startSubmenu("mainmenu_b3","mainmenu_menu",146);
submenuItem("Locksmiths","http://www.axssystems.com/locksmiths.html","","mainmenu_plain");
submenuItem("Security systems ","http://www.axssystems.com/alarms.html","","mainmenu_plain");
submenuItem("Access systems","http://www.axssystems.com/access.html","","mainmenu_plain");
submenuItem("Intercoms","http://www.axssystems.com/intercoms.html","","mainmenu_plain");
submenuItem("Iron Works","http://www.axssystems.com/ironworks.html","","mainmenu_plain");
endSubmenu("mainmenu_b3");

loc="";
