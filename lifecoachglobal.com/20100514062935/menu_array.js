/*
 Milonic DHTML Menu
 Written by Andy Woolley
 Copyright 2002 (c) Milonic Solutions. All Rights Reserved.
 Plase vist http://www.milonic.co.uk/menu or e-mail menu3@milonic.com
 You may use this menu on your web site free of charge as long as you place prominent links to http://www.milonic.co.uk/menu and
 your inform us of your intentions with your URL AND ALL copyright notices remain in place in all files including your home page
 Comercial support contracts are available on request if you cannot comply with the above rules.

 Please note that major changes to this file have been made and is not compatible with earlier versions..

 You no longer need to number your menus as in previous versions.
 The new menu structure allows you to name the menu instead. This means that you can remove menus and not break the system.
 The structure should also be much easier to modify, add & remove menus and menu items.

 If you are having difficulty with the menu please read the FAQ at http://www.milonic.co.uk/menu/faq.php before contacting us.

 Please note that the above text CAN be erased if you wish as long as copyright notices remain in place.
*/

//The following line is critical for menu operation, and MUST APPEAR ONLY ONCE.
menunum=0;menus=new Array();_d=document;function addmenu(){menunum++;menus[menunum]=menu;}function dumpmenus(){mt="<script language=JavaScript>";for(a=1;a<menus.length;a++){mt+=" menu"+a+"=menus["+a+"];"}mt+="<\/script>";_d.write(mt)}
//Please leave the above line intact. The above also needs to be enabled if it not already enabled unless you have more than one _array.js file


////////////////////////////////////
// Editable properties START here //
////////////////////////////////////

timegap=500                   // The time delay for menus to remain visible
followspeed=5                 // Follow Scrolling speed
followrate=50                 // Follow Scrolling Rate
suboffset_top=5               // Sub menu offset Top position
suboffset_left=10             // Sub menu offset Left position



XPMainStyle=[                 // XPMainStyle is an array of properties. You can have as many property arrays as you need
"FFFFFF",                     // Mouse Off Font Color
"transparent",                // Mouse Off Background Color (use zero for transparent in Netscape 6)
"89AEE2",                     // Mouse On Font Color
"transparent",                     // Mouse On Background Color
"D7EFF9",                     // Menu Border Color
"12",                         // Font Size (default is px but you can specify mm, pt or a percentage)
"normal",                     // Font Style (italic or normal)
"normal",                     // Font Weight (bold or normal)
"Arial, Verdana",   // Font Name
0,                            // Menu Item Padding or spacing
"images/arrowr.gif",       // Sub Menu Image (Leave this blank if not needed)
0,                            // 3D Border & Separator bar
,                             // 3D High Color
,                             // 3D Low Color
,                             // Current Page Item Font Color (leave this blank to disable)
,                             // Current Page Item Background Color (leave this blank to disable)
"images/arrowr.gif",       // Top Bar image (Leave this blank to disable)
,                             // Menu Header Font Color (Leave blank if headers are not needed)
,                             // Menu Header Background Color (Leave blank if headers are not needed)
,                             // Menu Item Separator Color
]


XPMenuStyle=[                 // XPMenuStyle is an array of properties. You can have as many property arrays as you need
"000000",                     // Mouse Off Font Color
"71A3D8",                // Mouse Off Background Color (use zero for transparent in Netscape 6)
"ffffff",                     // Mouse On Font Color
"021C4F",                     // Mouse On Background Color
"0E4681",                     // Menu Border Color
"12",                         // Font Size (default is px but you can specify mm, pt or a percentage)
"normal",                     // Font Style (italic or normal)
"normal",                     // Font Weight (bold or normal)
"Tahoma,Helvetica,Verdana",   // Font Name
2,                            // Menu Item Padding or spacing
,                             // Sub Menu Image (Leave this blank if not needed)
0,                            // 3D Border & Separator bar
,                             // 3D High Color
,                             // 3D Low Color
,                             // Current Page Item Font Color (leave this blank to disable)
,                             // Current Page Item Background Color (leave this blank to disable)
,                             // Top Bar image (Leave this blank to disable)
,                             // Menu Header Font Color (Leave blank if headers are not needed)
,                             // Menu Header Background Color (Leave blank if headers are not needed)
,                             // Menu Item Separator Color
]


addmenu(menu=[
"XPMain",                     // Menu Name - This is needed in order for this menu to be called
263,                          // Menu Top - The Top position of this menu in pixels
1,                           // Menu Left - The Left position of this menu in pixels
176,                             // Menu Width - Menus width in pixels
0,                            // Menu Border Width
,                             // Screen Position - here you can use "center;left;right;middle;top;bottom" or a combination of "center:middle"
XPMainStyle,                  // Properties Array - this array is declared higher up as you can see above
1,                            // Always Visible - allows this menu item to be visible at all time (1=on or 0=off)
,                             // Alignment - sets this menu elements text alignment, values valid here are: left, right or center
,                             // Filter - Text variable for setting transitional effects on menu activation - see above for more info
2,                            // Follow Scrolling Top Position - Tells this menu to follow the user down the screen on scroll placing the menu at the value specified.
0,                            // Horizontal Menu - Tells this menu to display horizontaly instead of top to bottom style (1=on or 0=off)
0,                            // Keep Alive - Keeps the menu visible until the user moves over another menu or clicks elsewhere on the page (1=on or 0=off)
"right",                             // Position of TOP sub image left:center:right
3,                            // Set the Overall Width of Horizontal Menu to specified width or 100% and height to a specified amount
0,                            // Right To Left - Used in Hebrew for example. (1=on or 0=off)
0,                            // Open the Menus OnClick - leave blank for OnMouseover (1=on or 0=off)
,                             // ID of the div you want to hide on MouseOver (useful for hiding form elements)
"images/button.gif", // Background image for menu Color must be set to transparent for this to work
0,                            // Scrollable Menu
,                             // Miscellaneous Menu Properties
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Meet&nbsp;the&nbsp;Coach","about-overview.htm",,"Meet the Coach",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Clients&nbsp;Speak","testimonials.htm target=_top",,"Clients Speak",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Career Coaching","coaching.htm target=_top",,"Career Coaching",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Counseling","performance.htm target=_top",,"Counseling",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Workshops","show-menu=workshops",,"Workshops",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Telecoaching","telecoaching.htm target=_top",,"Telecoaching",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>FAQs","faq.htm target=_top",,"FAQs",0 
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Free Newsletter","free-newsletter.htm target=_top",,"Free Newsletter",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Get&nbsp;In&nbsp;Touch!","getintouch.htm target=_top",,"Get In Touch!",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Let's&nbsp;Start","letsstart.htm target=_top",,"Lets Start",0
,"<img src='images/xp-blank.gif' border='0' align='absmiddle'>Home","index.htm target=_top",,"Home",0
])

addmenu(menu=[
"company",                      // Menu Name - This is needed in order for this menu to be called
,                             // Menu Top - The Top position of this menu in pixels
177,                             // Menu Left - The Left position of this menu in pixels
130,                          // Menu Width - Menus width in pixels
1,                            // Menu Border Width
,                             // Screen Position - here you can use "center;left;right;middle;top;bottom" or a combination of "center:middle"
XPMenuStyle,                  // Properties Array - this array is declared higher up as you can see above
0,                            // Always Visible - allows this menu item to be visible at all time (1=on or 0=off)
,                             // Alignment - sets this menu elements text alignment, values valid here are: left, right or center
"Alpha(style=0,opacity=90);Shadow(color=333333,Direction=115,Strength=5)",                             // Filter - Text variable for setting transitional effects on menu activation - see above for more info
0,                            // Follow Scrolling Top Position - Tells this menu to follow the user down the screen on scroll placing the menu at the value specified.
0,                            // Horizontal Menu - Tells this menu to display horizontaly instead of top to bottom style (1=on or 0=off)
0,                            // Keep Alive - Keeps the menu visible until the user moves over another menu or clicks elsewhere on the page (1=on or 0=off)
,                             // Position of TOP sub image left:center:right
,                             // Set the Overall Width of Horizontal Menu to specified width or 100% and height to a specified amount
0,                            // Right To Left - Used in Hebrew for example. (1=on or 0=off)
0,                            // Open the Menus OnClick - leave blank for OnMouseover (1=on or 0=off)
,                             // ID of the div you want to hide on MouseOver (useful for hiding form elements)
,           // Background image for menu Color must be set to transparent for this to work
0,                            // Scrollable Menu
"margin=1;",                  // Miscellaneous Menu Properties
,"&nbsp;Meet&nbsp;the&nbsp;Coach","about-overview.htm target=_top",,"Meet the Coach",0
,"&nbsp;How&nbsp;We&nbsp;Help","how-we-help.htm target=_top",,"How We Help",0
])
dumpmenus();

addmenu(menu=[
"workshops",                      // Menu Name - This is needed in order for this menu to be called
,                             // Menu Top - The Top position of this menu in pixels
177,                             // Menu Left - The Left position of this menu in pixels
130,                          // Menu Width - Menus width in pixels
1,                            // Menu Border Width
,                             // Screen Position - here you can use "center;left;right;middle;top;bottom" or a combination of "center:middle"
XPMenuStyle,                  // Properties Array - this array is declared higher up as you can see above
0,                            // Always Visible - allows this menu item to be visible at all time (1=on or 0=off)
,                             // Alignment - sets this menu elements text alignment, values valid here are: left, right or center
"Alpha(style=0,opacity=90);Shadow(color=333333,Direction=115,Strength=5)",                             // Filter - Text variable for setting transitional effects on menu activation - see above for more info
0,                            // Follow Scrolling Top Position - Tells this menu to follow the user down the screen on scroll placing the menu at the value specified.
0,                            // Horizontal Menu - Tells this menu to display horizontaly instead of top to bottom style (1=on or 0=off)
0,                            // Keep Alive - Keeps the menu visible until the user moves over another menu or clicks elsewhere on the page (1=on or 0=off)
,                             // Position of TOP sub image left:center:right
,                             // Set the Overall Width of Horizontal Menu to specified width or 100% and height to a specified amount
0,                            // Right To Left - Used in Hebrew for example. (1=on or 0=off)
0,                            // Open the Menus OnClick - leave blank for OnMouseover (1=on or 0=off)
,                             // ID of the div you want to hide on MouseOver (useful for hiding form elements)
,           // Background image for menu Color must be set to transparent for this to work
0,                            // Scrollable Menu
"margin=1;",                  // Miscellaneous Menu Properties
,"&nbsp;How&nbsp;We&nbsp;Train","how-we-train.htm target=_top",,"How We Train",0
,"&nbsp;Meet&nbsp;Johnny","meet-johnny.htm target=_top",,"Meet Johnny",0
])
dumpmenus();