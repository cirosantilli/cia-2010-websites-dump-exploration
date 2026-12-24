//The following line is critical for menu operation, and MUST APPEAR ONLY ONCE. If you have more than one menu_array.js file rem out this line in subsequent files
menunum=0;menus=new Array();_d=document;function addmenu(){menunum++;menus[menunum]=menu;}function dumpmenus(){mt="<script language=javascript>";for(a=1;a<menus.length;a++){mt+=" menu"+a+"=menus["+a+"];"}mt+="<\/script>";_d.write(mt)}
//Please leave the above line intact. The above also needs to be enabled if it not already enabled unless this file is part of a multi pack.

////////////////////////////////////
// Editable properties START here //
////////////////////////////////////

// Special effect string for IE5.5 or above for more filters
if(navigator.appVersion.indexOf("MSIE 6.0")>0)
{
	effect = "Fade(duration=0.3);Alpha(style=0,opacity=100);Shadow(color='#999999', Direction=130, Strength=5)"
}
else
{
	effect = "Shadow(color='#BBBBBB', Direction=135, Strength=2)" // Stop IE5.5 bug when using more than one filter
}


timegap=500				// The time delay for menus to remain visible
followspeed=5				// Follow Scrolling speed
followrate=40				// Follow Scrolling Rate
suboffset_top=5;			// Sub menu offset Top position 
suboffset_left=1;			// Sub menu offset Left position

style1=[				// style1 is an array of properties. You can have as many property arrays as you need. This means that menus can have their own style.
"7B7B7B",				// Mouse Off Font Color
"F6F6F6",				// Mouse Off Background Color
"000000",				// Mouse On Font Color
"0F73B9",				// Mouse On Background Color
"e2e2e2",				// Menu Border Color 
10,					// Font Size in pixels
"normal",				// Font Style (italic or normal)
"bold",					// Font Weight (bold or normal)
"Verdana",			// Font Name
4,					// Menu Item Padding
,					// Sub Menu Image (Leave this blank if not needed)
,					// 3D Border & Separator bar
,				// 3D High Color
,				// 3D Low Color
,				// Current Page Item Font Color (leave this blank to disable)
,				// Current Page Item Background Color (leave this blank to disable)
,					// Top Bar image (Leave this blank to disable)
,				// Menu Header Font Color (Leave blank if headers are not needed)
,				// Menu Header Background Color (Leave blank if headers are not needed)
]

style2=[				// style1 is an array of properties. You can have as many property arrays as you need. This means that menus can have their own style.
"7B7B7B",				// Mouse Off Font Color
"F6f6f6",				// Mouse Off Background Color
"000000",				// Mouse On Font Color
"C7F2F8",				// Mouse On Background Color
"e2e2e2",				// Menu Border Color 
10,					// Font Size in pixels
"normal",				// Font Style (italic or normal)
"bold",					// Font Weight (bold or normal)
"Verdana",			// Font Name
2,					// Menu Item Padding
"images/mainbullet.gif",					// Sub Menu Image (Leave this blank if not needed)
,					// 3D Border & Separator bar
,				// 3D High Color
,				// 3D Low Color
,				// Current Page Item Font Color (leave this blank to disable)
,				// Current Page Item Background Color (leave this blank to disable)
,					// Top Bar image (Leave this blank to disable)
,				// Menu Header Font Color (Leave blank if headers are not needed)
,				// Menu Header Background Color (Leave blank if headers are not needed)
]


addmenu(menu=[						// This is the array that contains your menu properties and details
"mainmenu",						// Menu Name - This is needed in order for the menu to be called
115,							// Menu Top - The Top position of the menu in pixels
-1,							// Menu Left - The Left position of the menu in pixels
155,							// Menu Width - Menus width in pixels
1,							// Menu Border Width 
"center",							// Screen Position - here you can use "center;left;right;middle;top;bottom" or a combination of "center:middle"
style1,							// Properties Array - this is set higher up, as above
1,							// Always Visible - allows the menu item to be visible at all time (1=on/0=off)
"center",						// Alignment - sets the menu elements text alignment, values valid here are: left, right or center
,							// Filter - Text variable for setting transitional effects on menu activation - see above for more info
,							// Follow Scrolling - Tells the menu item to follow the user down the screen (visible at all times) (1=on/0=off)
1, 							// Horizontal Menu - Tells the menu to become horizontal instead of top to bottom style (1=on/0=off)
,							// Keep Alive - Keeps the menu visible until the user moves over another menu or clicks elsewhere on the page (1=on/0=off)
,							// Position of TOP sub image left:center:right
,							// Set the Overall Width of Horizontal Menu to 100% and height to the specified amount (Leave blank to disable)
,							// Right To Left - Used in Hebrew for example. (1=on/0=off)
,							// Open the Menus OnClick - leave blank for OnMouseover (1=on/0=off)
,							// ID of the div you want to hide on MouseOver (useful for hiding form elements)
,							// Reserved for future use
,							// Reserved for future use
,							// Reserved for future use


,"&nbsp;ABOUT US","about.htm",,,1
,"&nbsp;TRAINING","show-menu=abc","#","",1
,"&nbsp;PLACEMENTS","show-menu=xyz","#","",1
,"&nbsp;TESTING&nbsp;SERVICES","testing_new.htm",,,1
,"&nbsp;CONTACT US","contact.htm",,,1
])

addmenu(menu=["abc",
	,,180,1,"",style1,,"left",effect,,,,,,,,,,,,

,"&nbsp;CGFNS","cgfns.htm",,,1
,"&nbsp;NCLEX-RN","nclex.htm",,,1
,"&nbsp;IELTS","ielts.htm",,,1
,"&nbsp;ACLS","acls.htm",,,1
,"&nbsp;EMERGENCY NURSING","emergency.htm",,,1
,"&nbsp;NURSING ADMINISTRATION","nursing.htm",,,1
,"&nbsp;TRAINING PROCESS FLOW ","mgnp.pdf",,,1
])

addmenu(menu=["xyz",
	,,215,1,"",style1,,"left",effect,,,,,,,,,,,,

,"&nbsp;PLACEMENT PROCESS FLOW","flow.htm",,,1
,"&nbsp;ELIGIBILITY","eligibility.htm",,,1
,"&nbsp;HIGHLIGHTS","highlights.htm",,,1
,"&nbsp;DOCUMENTS REQUIRED","documents.htm",,,1
])
		
dumpmenus()