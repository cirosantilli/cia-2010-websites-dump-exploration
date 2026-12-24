function targetBlank(URL){
	window.open(URL, '', '')
}

/***********************************************************************************
*	(c) Ger Versluis 2000 version 5.411 24 December 2001 (updated Jan 31st, 2003 by Dynamic Drive for Opera7)
*	For info write to menus@burmees.nl		          *
*	You may remove all comments for faster loading	          *		
***********************************************************************************/

	var NoOffFirstLineMenus=6;			// Number of first level items
	var LowBgColor='white';			// Background color when mouse is not over
	var LowSubBgColor='white';			// Background color when mouse is not over on subs
	var HighBgColor='black';			// Background color when mouse is over
	var HighSubBgColor='black';			// Background color when mouse is over on subs
	var FontLowColor='black';			// Font color when mouse is not over
	var FontSubLowColor='black';			// Font color subs when mouse is not over
	var FontHighColor='white';			// Font color when mouse is over
	var FontSubHighColor='white';			// Font color subs when mouse is over
	var BorderColor='black';			// Border color
	var BorderSubColor='black';			// Border color for subs
	var BorderWidth=0;				// Border width
	var BorderBtwnElmnts=0;			// Border between elements 1 or 0
	var FontFamily="sans-serif, Arial Unicode MS, Arial, Helvetica"	// Font family menu items
	var FontSize=8;				// Font size menu items
	var FontBold=1;				// Bold menu items 1 or 0
	var FontItalic=0;				// Italic menu items 1 or 0
	var MenuTextCentered='left';			// Item text position 'left', 'center' or 'right'
	var MenuCentered='left';			// Menu horizontal position 'left', 'center' or 'right'
	var MenuVerticalCentered='top';		// Menu vertical position 'top', 'middle','bottom' or static
	var ChildOverlap=.02;				// horizontal overlap child/ parent
	var ChildVerticalOverlap=.2;			// vertical overlap child/ parent
	var StartTop=2;				// Menu offset x coordinate
	var StartLeft=0;				// Menu offset y coordinate
	var VerCorrect=0;				// Multiple frames y correction
	var HorCorrect=0;				// Multiple frames x correction
	var LeftPaddng=3;				// Left padding
	var TopPaddng=2;				// Top padding
	var FirstLineHorizontal=1;			// SET TO 1 FOR HORIZONTAL MENU, 0 FOR VERTICAL
	var MenuFramesVertical=1;			// Frames in cols or rows 1 or 0
	var DissapearDelay=100;			// delay before menu folds in
	var TakeOverBgColor=1;			// Menu frame takes over background color subitem frame
	var FirstLineFrame='navig';			// Frame where first level appears
	var SecLineFrame='space';			// Frame where sub levels appear
	var DocTargetFrame='space';			// Frame where target documents appear
	var TargetLoc='MuseGlobal_Menu_Position';				// span id for relative positioning
	var HideTop=0;				// Hide first level when loading new document 1 or 0
	var MenuWrap=1;				// enables/ disables menu wrap 1 or 0
	var RightToLeft=0;				// enables/ disables right to left unfold 1 or 0
	var UnfoldsOnClick=0;			// Level 1 unfolds onclick/ onmouseover
	var WebMasterCheck=0;			// menu tree checking on or off 1 or 0
	var ShowArrow=0;				// Uses arrow gifs when 1
	var KeepHilite=1;				// Keep selected path highligthed
	var Arrws=['tri.gif',5,10,'tridown.gif',10,5,'trileft.gif',5,10];	// Arrow source, width and height

function BeforeStart(){return}
function AfterBuild(){return}
function BeforeFirstOpen(){return}
function AfterCloseAll(){return}


// Menu tree
// MenuX=new Array(Text to show, Link, background image (optional), number of sub elements, height, width);
// For rollover images set "Text to show" to:  "rollover:Image1.jpg:Image2.jpg"

var PrefixURL = '..';
var currentImage = '';

currentImage = currentSection == 'solutions' ? "rollover:images/menu01_ON.gif" : "rollover:images/menu01.gif";
Menu1=new Array(currentImage + ":images/menu01_ON.gif",PrefixURL+"/solutions/","",6,28,81);

currentImage = currentSection == 'trymuse' ? "rollover:images/menu02_ON.gif" : "rollover:images/menu02.gif";
Menu2=new Array(currentImage + ":images/menu02_ON.gif",PrefixURL+"/trymuse/","",2,28,77);

currentImage = currentSection == 'partner' ? "rollover:images/menu03_ON.gif" : "rollover:images/menu03.gif";
Menu3=new Array(currentImage + ":images/menu03_ON.gif",PrefixURL+"/partner/","",2,28,103);

currentImage = currentSection == 'news' ? "rollover:images/menu04_ON.gif" : "rollover:images/menu04.gif";
Menu4=new Array(currentImage + ":images/menu04_ON.gif",PrefixURL+"/news/","",3,28,109);

currentImage = currentSection == 'company' ? "rollover:images/menu05_ON.gif" : "rollover:images/menu05.gif";
Menu5=new Array(currentImage + ":images/menu05_ON.gif",PrefixURL+"/company/","",0,28,71);

currentImage = currentSection == 'contact' ? "rollover:images/menu06_ON.gif" : "rollover:images/menu06.gif";
Menu6=new Array(currentImage + ":images/menu06_ON.gif",PrefixURL+"/contact/","",0,28,78);

Menu1_1=new Array("rollover:images/menu01_01.gif:images/menu01_01_ON.gif",PrefixURL+"/solutions/technology.html","",3,30,205);
Menu1_2=new Array("rollover:images/menu01_02.gif:images/menu01_02_ON.gif",PrefixURL+"/solutions/discovery_tools.html","");
Menu1_3=new Array("rollover:images/menu01_03.gif:images/menu01_03_ON.gif",PrefixURL+"/solutions/authentication_tools.html","");
Menu1_4=new Array("rollover:images/menu01_04.gif:images/menu01_04_ON.gif",PrefixURL+"/solutions/content_integration_tools.html","");
Menu1_5=new Array("rollover:images/menu01_05.gif:images/menu01_05_ON.gif",PrefixURL+"/solutions/application_integration_tools.html","");
Menu1_6=new Array("rollover:images/menu01_06.gif:images/menu01_06_ON.gif",PrefixURL+"/solutions/management_tools.html","");

Menu1_1_1=new Array("rollover:images/menu01_01_01.gif:images/menu01_01_01_ON.gif",PrefixURL+"/solutions/hub_architecture.html","",0,30,205);
Menu1_1_2=new Array("rollover:images/menu01_01_02.gif:images/menu01_01_02_ON.gif",PrefixURL+"/solutions/intersystem_architecture.html","");
Menu1_1_3=new Array("rollover:images/menu01_01_03.gif:images/menu01_01_03_ON.gif",PrefixURL+"/solutions/metasearch_architecture.html","");

Menu2_1=new Array("rollover:images/menu02_01.gif:images/menu02_01_ON.gif","javascript: targetBlank('http://www.museseek.com/')","",0,30,140);
Menu2_2=new Array("rollover:images/menu02_02.gif:images/menu02_02_ON.gif",PrefixURL+"/trymuse/request.php","");

Menu3_1=new Array("rollover:images/menu03_01.gif:images/menu03_01_ON.gif",PrefixURL+"/partner/showcase.html","",0,30,125);
Menu3_2=new Array("rollover:images/menu03_02.gif:images/menu03_02_ON.gif",PrefixURL+"/partner/inquiry.php","");

Menu4_1=new Array("rollover:images/menu04_01.gif:images/menu04_01_ON.gif",PrefixURL+"/news/press.html","",0,30,130);
Menu4_2=new Array("rollover:images/menu04_02.gif:images/menu04_02_ON.gif",PrefixURL+"/news/events.html","");
Menu4_3=new Array("rollover:images/menu04_03.gif:images/menu04_03_ON.gif",PrefixURL+"/news/articles.html","");

