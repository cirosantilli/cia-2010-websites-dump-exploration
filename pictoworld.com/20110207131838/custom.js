//UDMv3.5
//**DO NOT EDIT THIS *****
if (!exclude) { //********
//************************



///////////////////////////////////////////////////////////////////////////
//
//  ULTIMATE DROPDOWN MENU VERSION 3.5 by Brothercake
//  This is a special version for Dynamic Drive (http://www.dynamicdrive.com)
//
//  Link-wrapping routine by Brendan Armstrong
//  Original KDE modifications by David Joham
//  Opera reload/resize based on a routine by Michael Wallner
//  Select-element hiding routine by Huy Do
//
///////////////////////////////////////////////////////////////////////////



// *** POSITIONING AND STYLES *********************************************



var menuALIGN = "center";		// alignment
var absLEFT = 	0;		// absolute left or right position (if menu is left or right aligned)
var absTOP = 	0; 		// absolute top position

var staticMENU = false;		// static positioning mode (ie5,ie6 and ns4 only)

var stretchMENU = false;		// show empty cells
var showBORDERS = false;		// show empty cell borders

var baseHREF = "";	// base path to .js files for the script (ie: resources/)
var zORDER = 	1000;		// base z-order of nav structure (not ns4)

var mCOLOR = 	"lightblue";	// main nav cell color
var rCOLOR = 	"lightgreen";	// main nav cell rollover color
var bSIZE = 	1;		// main nav border size
var bCOLOR = 	"black"	// main nav border color
var aLINK = 	"brown";	// main nav link color
var aHOVER = 	"";		// main nav link hover-color (dual purpose)
var aDEC = 	"none";		// main nav link decoration
var fFONT = 	"arial";	// main nav font face
var fSIZE = 	13;		// main nav font size (pixels)
var fWEIGHT = 	"bold"		// main nav font weight
var tINDENT = 	7;		// main nav text indent (if text is left or right aligned)
var vPADDING = 	7;		// main nav vertical cell padding
var vtOFFSET = 	0;		// main nav vertical text offset (+/- pixels from middle)

var keepLIT =	true;		// keep rollover color when browsing menu
var vOFFSET = 	5;		// shift the submenus vertically
var hOFFSET = 	4;		// shift the submenus horizontally

var smCOLOR = 	"lightblue";	// submenu cell color

var srCOLOR = 	"lightgreen";	// submenu cell rollover color
var sbSIZE = 	1;		// submenu border size
var sbCOLOR = 	"black"	// submenu border color
var saLINK = 	"black";	// submenu link color
var saHOVER = 	"";		// submenu link hover-color (dual purpose)
var saDEC = 	"none";		// submenu link decoration
var sfFONT = 	"arial,arial";// submenu font face
var sfSIZE = 	13;		// submenu font size (pixels)
var sfWEIGHT = 	"normal"	// submenu font weight
var stINDENT = 	5;		// submenu text indent (if text is left or right aligned)
var svPADDING = 1;		// submenu vertical cell padding
var svtOFFSET = 0;		// submenu vertical text offset (+/- pixels from middle)

var shSIZE =	2;		// submenu drop shadow size
var shCOLOR =	"#cccccc";	// submenu drop shadow color
var shOPACITY = 75;		// submenu drop shadow opacity (not ie4,ns4 or opera)

var keepSubLIT = true;		// keep submenu rollover color when browsing child menu
var chvOFFSET = -12;		// shift the child menus vertically
var chhOFFSET = 7;		// shift the child menus horizontally

var openTIMER = 10;		// [** new **] menu opening delay time (not ns4/op5/op6)
var openChildTIMER = 20;	// [** new **] child-menu opening delay time (not ns4/op5/op6)
var closeTIMER = 330;		// menu closing delay time

var cellCLICK = true;		// links activate on TD click
var aCURSOR = "hand";		// cursor for active links (not ns4 or opera)

var altDISPLAY = "";		// where to display alt text
//var allowRESIZE = mu;		// allow resize/reload

var redGRID = false;		// show a red grid
var gridWIDTH = 780;		// override grid width
var gridHEIGHT = 500;		// override grid height
var documentWIDTH = 0;		// override document width

var hideSELECT = false;		// auto-hide select boxes when menus open (ie only)
var allowForSCALING = false;	// allow for text scaling in gecko browsers
var allowPRINTING = false;	// allow the navbar and menus to print (not ns4)

var arrWIDTH = 13;		// [** new **] arrow width (not ns4/op5/op6)
var arrHEIGHT = 13;		// [** new **] arrow height (not ns4/op5/op6)

var arrHOFFSET = -1;		// [** new **] arrow horizontal offset (not ns4/op5/op6)
var arrVOFFSET = -3;		// [** new **] arrow vertical offset (not ns4/op5/op6)
var arrVALIGN = "middle";	// [** new **] arrow vertical align (not ns4/op5/op6)

var arrLEFT = "<";		// [** new **] left arrow (not ns4/op5/op6)
var arrRIGHT = ">";		// [** new **] right arrow (not ns4/op5/op6)



//** LINKS ***********************************************************


// add main link item ("url","Link name",width,"text-alignment","_target","alt text",top position,left position,"key trigger","mCOLOR","rCOLOR","aLINK","aHOVER") [** last four are new **]




addMainItem("index.html","Home",105,"center","","",0,0,"","#ccffff","#CCFFFF","#000066","#660066");


addMainItem("","Fundamentals",120,"center","","",0,0,"","","","","");

	defineSubmenuProperties(155,"left","center",-4,0,"","","","","","","");

	addSubmenuItem("journey.html","A Journey for a Lifetime","","");
	addSubmenuItem("pictogram_symbols.html","Pictogram Symbols","","");
	addSubmenuItem("user_groups.html","User Groups","","");





addMainItem("","Workshops",140,"center","","",0,0,"","","","","");
	defineSubmenuProperties(200,"left","center",-4,0,"","","","","","","");
	addSubmenuItem("Create_Learn.htm","Create, Learn & Communicate","","");
	addSubmenuItem("symbols_in_motion.htm","Symbols in Motion","","");




addMainItem("","Printed Material",120,"center","","",0,0,"","","","","");

	defineSubmenuProperties(150,"left","center",-4,0,"","","","","","","");
	addSubmenuItem("Pictogram_symbols_book.html","Pictogram Symbols Book","","");
	addSubmenuItem("ABC_stories.html","ABC Stories","","");
	addSubmenuItem("Alphabet_rhymes.html","Alphabet Rhymes","","");
	addSubmenuItem("pictoposters.html","Posters: Free","","");
	addSubmenuItem("colouring_pages.html","Colouring Pages: Free","","");


addMainItem("","Software",120,"center","","",0,0,"","","","","");

	defineSubmenuProperties(120,"left","center",-4,0,"","","","","","","");
	addSubmenuItem("pictoprint.html","PictoPrint 2.0","","");
	addSubmenuItem("pictoaction.html","PictoACTION","","");
	addSubmenuItem("pictocom_se.html","PICTOCOM SE","","");
	addSubmenuItem("spect.html","SPECT","","");


addMainItem("","Contacts",80,"center","","",0,0,"","","","","");

	defineSubmenuProperties(150,"right","center",-4,0,"","","","","","","");
	addSubmenuItem("contactform.html","Contact Us","","");
	addSubmenuItem("contacts.html","International","","");
addSubmenuItem("http://www.pictoworld.com/forum/abbforum.asp?ofact=0&ofmsgid=&ofdisp=0&ofpage=&ofrand=456318#openforum","Discussion Forum","","");
	addSubmenuItem("presentations.html","Presentations","","");
addSubmenuItem("articles.html","Books & Articles","","");
addSubmenuItem("languages.html","Languages","","");



addMainItem("store.html","Store",80,"center","","",0,0,"","#660000","#000000","#ffffff","#ffffff");



//**DO NOT EDIT THIS *****
}//***********************
//************************
