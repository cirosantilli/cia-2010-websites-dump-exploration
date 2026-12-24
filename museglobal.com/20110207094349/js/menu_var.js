function targetBlank(URL){
    window.open(URL, '', '')
}

var rePosAfterTime = 500;

/***********************************************************************************
*    (c) Ger Versluis 2000 version 5.411 24 December 2001 (updated Jan 31st, 2003 by Dynamic Drive for Opera7)
*    For info write to menus@burmees.nl                  *
*    You may remove all comments for faster loading              *        
***********************************************************************************/

    var NoOffFirstLineMenus=6;            // Number of first level items

    var LowBgColor='#c03900';            // Background color when mouse is not over
    var LowSubBgColor='#c03900';            // Background color when mouse is not over on subs
    var HighBgColor='c03900';            // Background color when mouse is over
    var HighSubBgColor='#c03900';            // Background color when mouse is over on subs
    var FontLowColor='c03900';            // Font color when mouse is not over
    var FontSubLowColor='#c03900';            // Font color subs when mouse is not over
    var FontHighColor='c03900';            // Font color when mouse is over
    var FontSubHighColor='#c03900';            // Font color subs when mouse is over
    var BorderColor='#c03900';            // Border color
    var BorderSubColor='#c03900';            // Border color for subs
    var BorderWidth=0;                // Border width
    var BorderBtwnElmnts=0;            // Border between elements 1 or 0
    var FontFamily="Century Schoolbook, sans-serif, Arial Unicode MS, Arial, Helvetica"    // Font family menu items
    var FontSize=0;                // Font size menu items
    var FontBold=0;                // Bold menu items 1 or 0
    var FontItalic=0;                // Italic menu items 1 or 0
    var MenuTextCentered='center';            // Item text position 'left', 'center' or 'right'
    var MenuCentered='left';            // Menu horizontal position 'left', 'center' or 'right'
    var MenuVerticalCentered='top';        // Menu vertical position 'top', 'middle','bottom' or static
    var ChildOverlap=.02;                // horizontal overlap child/ parent
    var ChildVerticalOverlap=.2;            // vertical overlap child/ parent
    var StartTop=0;                // Menu offset x coordinate
    var StartLeft=0;                // Menu offset y coordinate
    var VerCorrect=0;                // Multiple frames y correction
    var HorCorrect=0;                // Multiple frames x correction
    var LeftPaddng=0;                // Left padding
    var TopPaddng=0;                // Top padding
    var FirstLineHorizontal=1;            // SET TO 1 FOR HORIZONTAL MENU, 0 FOR VERTICAL
    var MenuFramesVertical=1;            // Frames in cols or rows 1 or 0
    var DissapearDelay=100;            // delay before menu folds in
    var TakeOverBgColor=1;            // Menu frame takes over background color subitem frame
    var FirstLineFrame='navig';            // Frame where first level appears
    var SecLineFrame='space';            // Frame where sub levels appear
    var DocTargetFrame='space';            // Frame where target documents appear
    var TargetLoc='menu';                // span id for relative positioning
    var HideTop=0;                // Hide first level when loading new document 1 or 0
    var MenuWrap=1;                // enables/ disables menu wrap 1 or 0
    var RightToLeft=0;                // enables/ disables right to left unfold 1 or 0
    var UnfoldsOnClick=0;            // Level 1 unfolds onclick/ onmouseover
    var WebMasterCheck=0;            // menu tree checking on or off 1 or 0
    var ShowArrow=0;                // Uses arrow gifs when 1
    var KeepHilite=1;                // Keep selected path highligthed
    var Arrws=['tri.gif',5,10,'tridown.gif',10,5,'trileft.gif',5,10];    // Arrow source, width and height

function BeforeStart(){return}
function AfterBuild(){return}
function BeforeFirstOpen(){return}
function AfterCloseAll(){return}

// Menu tree
// MenuX=new Array(Text to show, Link, background image (optional), number of sub elements, height, width);
// For rollover images set "Text to show" to:  "rollover:Image1.jpg:Image2.jpg"

var PrefixURL = '..';
switch(currentSection) {
    case 'home':
        PrefixURL = '.';
    break;
    case 'phpdig':
        PrefixURL = '..';
    break;
    case 'blog':
        PrefixURL = 'http://www.museglobal.com';
    break;
    case 'resources':
        if(window.currentSubSection && window.currentSubSection == 'articles')
            PrefixURL = '../..';
        else
            PrefixURL = '..';
    break;
}
var currentImage = '';

    currentImage = currentSection == 'solutions' ? PrefixURL+"/images/menu_01_on.gif" : PrefixURL+"/images/menu_01.gif";
Menu1 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_01_on.gif", PrefixURL+"/solutions/","",4,35,102);
    currentImage = currentSection == 'technology' ? PrefixURL+"/images/menu_02_on.gif" : PrefixURL+"/images/menu_02.gif";
Menu2 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_02_on.gif", PrefixURL+"/technology/","",4,35,120);
    currentImage = currentSection == 'trymuse' ? PrefixURL+"/images/menu_03_on.gif" : PrefixURL+"/images/menu_03.gif";
Menu3 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_03_on.gif", PrefixURL+"/trymuse/","",1,35,96);
    currentImage = currentSection == 'blog' ? PrefixURL+"/images/menu_04_on.gif" : PrefixURL+"/images/menu_04.gif";
Menu4 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_04_on.gif", "http://blog.museglobal.com/","",0,35,63);
    currentImage = currentSection == 'partner' ? PrefixURL+"/images/menu_05_on.gif" : PrefixURL+"/images/menu_05.gif";
Menu5 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_05_on.gif", PrefixURL+"/partner/","",6,35,95);
    currentImage = currentSection == 'about' ? PrefixURL+"/images/menu_06_on.gif" : PrefixURL+"/images/menu_06.gif";
Menu6 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_06_on.gif", PrefixURL+"/about/","",6,35,74);
    currentImage = currentSection == 'resources' ? PrefixURL+"/images/menu_07_on.gif" : PrefixURL+"/images/menu_07.gif";
Menu7 = new Array("rollover*" + currentImage + "*"+PrefixURL+"/images/menu_07_on.gif", PrefixURL+"/resources/","",0,35,109);

Menu1_1=new Array("rollover*"+PrefixURL+"/images/menu_01_01.gif*"+PrefixURL+"/images/menu_01_01_on.gif",PrefixURL+"/solutions/index.html","",0,30,194);
Menu1_2=new Array("rollover*"+PrefixURL+"/images/menu_01_02.gif*"+PrefixURL+"/images/menu_01_02_on.gif",PrefixURL+"/solutions/enterprises.html","");
Menu1_3=new Array("rollover*"+PrefixURL+"/images/menu_01_03.gif*"+PrefixURL+"/images/menu_01_03_on.gif",PrefixURL+"/solutions/media.html","");
Menu1_4=new Array("rollover*"+PrefixURL+"/images/menu_01_04.gif*"+PrefixURL+"/images/menu_01_04_on.gif",PrefixURL+"/solutions/government.html","");

Menu2_1=new Array("rollover*"+PrefixURL+"/images/menu_02_01.gif*"+PrefixURL+"/images/menu_02_01_on.gif",PrefixURL+"/technology/index.html","",0,30,240);
Menu2_2=new Array("rollover*"+PrefixURL+"/images/menu_02_02.gif*"+PrefixURL+"/images/menu_02_02_on.gif",PrefixURL+"/technology/contentIntegration.html","");
Menu2_3=new Array("rollover*"+PrefixURL+"/images/menu_02_03.gif*"+PrefixURL+"/images/menu_02_03_on.gif",PrefixURL+"/technology/customFeedsAndAlerts.html","");
Menu2_4=new Array("rollover*"+PrefixURL+"/images/menu_02_04.gif*"+PrefixURL+"/images/menu_02_04_on.gif",PrefixURL+"/technology/majorPlatform.html","");

Menu3_1=new Array("rollover*"+PrefixURL+"/images/menu_03_01.gif*"+PrefixURL+"/images/menu_03_01_on.gif",PrefixURL+"/trymuse/request.php","",0,30,208);

Menu5_1=new Array("rollover*"+PrefixURL+"/images/menu_05_01.gif*"+PrefixURL+"/images/menu_05_01_on.gif",PrefixURL+"/partner/index.html","",0,30,198);
Menu5_2=new Array("rollover*"+PrefixURL+"/images/menu_05_02.gif*"+PrefixURL+"/images/menu_05_02_on.gif",PrefixURL+"/partner/enterprises.html","");
Menu5_3=new Array("rollover*"+PrefixURL+"/images/menu_05_03.gif*"+PrefixURL+"/images/menu_05_03_on.gif",PrefixURL+"/partner/media.html","");
Menu5_4=new Array("rollover*"+PrefixURL+"/images/menu_05_04.gif*"+PrefixURL+"/images/menu_05_04_on.gif",PrefixURL+"/partner/government.html","");
Menu5_5=new Array("rollover*"+PrefixURL+"/images/menu_05_05.gif*"+PrefixURL+"/images/menu_05_05_on.gif",PrefixURL+"/partner/showcase.html","");
Menu5_6=new Array("rollover*"+PrefixURL+"/images/menu_05_06.gif*"+PrefixURL+"/images/menu_05_06_on.gif",PrefixURL+"/partner/inquiry.php","");

Menu6_1=new Array("rollover*"+PrefixURL+"/images/menu_06_01.gif*"+PrefixURL+"/images/menu_06_01_on.gif",PrefixURL+"/about/index.html","",0,30,171);
Menu6_2=new Array("rollover*"+PrefixURL+"/images/menu_06_02.gif*"+PrefixURL+"/images/menu_06_02_on.gif",PrefixURL+"/about/team.html","");
Menu6_3=new Array("rollover*"+PrefixURL+"/images/menu_06_03.gif*"+PrefixURL+"/images/menu_06_03_on.gif",PrefixURL+"/about/contact.html","");
Menu6_4=new Array("rollover*"+PrefixURL+"/images/menu_06_04.gif*"+PrefixURL+"/images/menu_06_04_on.gif",PrefixURL+"/about/events.html","");
Menu6_5=new Array("rollover*"+PrefixURL+"/images/menu_06_05.gif*"+PrefixURL+"/images/menu_06_05_on.gif",PrefixURL+"/about/press.html","");
Menu6_6=new Array("rollover*"+PrefixURL+"/images/menu_06_06.gif*"+PrefixURL+"/images/menu_06_06_on.gif",PrefixURL+"/about/newsroom.html","");

