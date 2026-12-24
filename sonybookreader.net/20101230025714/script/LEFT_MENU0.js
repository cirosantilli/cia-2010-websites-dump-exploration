_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=-2;
buildafterload="true";


with(menuStyle=new mm_style()){
bordercolor="#ffffff";
borderstyle="solid";
borderwidth="1";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontstyle="normal";
fontweight="bold";
image="images/dots9.gif";
offbgcolor="#090A09";
offcolor="White";
onbgcolor="#702424";
oncolor="White";
padding="10";
separatorcolor="#ffffff";
separatorsize="1";
subimage="images/arrow.gif";
subimagepadding="2";
overimage="images/dots9.gif";
imagepadding="6";
itemwidth="196";
}

with(submenuStyle=new mm_style()){
bordercolor="#702424";
borderstyle="solid";
borderwidth="5";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontstyle="normal";
offbgcolor="#702424";
offcolor="#ffffff";
onbgcolor="#511A1A";
oncolor="#ffffff";
padding="4";
pagecolor="Black";
separatorcolor="#511A1A";
separatorsize="1";
subimage="images/arrow.gif";
subimagepadding="2";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
orientation="vertical";
aI("text=Sony Reader Touch;target=;url=Sony-Reader-Touch.html;");
aI("text=Sony Book Reader;target=;url=http://www.sonybookreader.net/;");
aI("text=eBook Reader;target=;url=eBook-Reader.html;");
aI("text=eReader Review;target=;url=eReader-Review.html;");
aI("text=Kindle eBook Reader;target=;url=Kindle-eBook-Reader.html;");
aI("text=Cybook ePaper;target=;url=Cybook-ePaper.html;");
aI("text=Sony PRS 500;target=;url=Sony-PRS-500.html;");
aI("text=Compare Ebook Readers;target=;url=Compare-Ebook-Readers.html;");
aI("text=Wireless Reader;target=;url=Wireless-Reader.html;");
aI("text=Sony eBook;target=;url=Sony-eBook.html;");
aI("text=Digital Book Readers;target=;url=Digital-Book-Readers.html;");
aI("text=Handheld eBook Readers;target=;url=Handheld-eBook-Readers.html;");
}


 drawMenus();
