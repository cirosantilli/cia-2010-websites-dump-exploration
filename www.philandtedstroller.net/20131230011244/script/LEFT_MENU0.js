_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=2;
buildafterload="true";


with(menuStyle=new mm_style()){
bordercolor="White";
borderstyle="solid";
borderwidth="0";
fontfamily="Arial";
fontsize="12pt";
fontstyle="normal";
fontweight="bold";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="White";
offcolor="#6F6F6F";
onbgcolor="#43B1D1";
oncolor="White";
padding="10";
separatorcolor="White";
separatorsize="30";
subimage="images/white_arrow.gif";
subimagepadding="6";
itemwidth="215";
}

with(submenuStyle=new mm_style()){
bordercolor="#7D8588";
borderstyle="solid";
borderwidth="3";
fontfamily="Arial";
fontsize="8pt";
fontstyle="bold";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="#7D8588";
offcolor="#FFFFFF";
onbgcolor="#999999";
oncolor="#000000";
padding="4";
subimage="images/white_arrow.gif";
subimagepadding="5";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
aI("text=Phil and Teds Stroller - Choosing the Right Stroller;target=;url=http://www.philandtedstroller.net/;");
aI("text=Phil and Ted Stroller;target=;url=Phil-and-Ted-Stroller.html;");
aI("text=Strollers for Twins;target=;url=Strollers-for-Twins.html;");
aI("text=Phil and Teds Double Stroller;target=;url=Phil-and-Teds-Double-Stroller.html;");
aI("text=Phil and Teds E3 Stroller;target=;url=Phil-and-Teds-E3-Stroller.html;");
aI("text=Sit and Stand Stroller;target=;url=Sit-and-Stand-Stroller.html;");
aI("text=Phil and Teds Strollers;target=;url=Phil-and-Teds-Strollers.html;");
aI("text=Car Booster Seat;target=;url=Car-Booster-Seat.html;");
aI("text=Site Map;target=;url=sitemap-page-order.html;");
aI("text=Privacy Policy;target=;url=Privacy-Policy.html;");
aI("text=Contact Us;target=;url=Contact-Us.html;");
}


 drawMenus();
