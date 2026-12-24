_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=10;
buildafterload="true";


with(submenuStyle=new mm_style()){
bordercolor="#ffffff";
borderwidth="1";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontweight="normal";
offbgcolor="#9D4675";
offcolor="#000000";
oncolor="#ffffff";
separatorcolor="#ffffff";
separatorsize="1";
subimage="images/black_round_white.gif";
}

with(menuStyle=new mm_style()){
align="left";
bordercolor="ForestGreen";
borderwidth="1";
fontfamily="Arial";
fontsize="10pt";
image="images/sepsquare11.gif";
offbgcolor="ForestGreen";
offcolor="White";
oncolor="#000000";
padding="2";
separatorcolor="Transparent";
separatorsize="0";
overimage="images/sepsquare_on.gif";
imagepadding="2";
imageposition="right";
itemwidth="100";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
itemwidth="120";
orientation="vertical";
openstyle="rtl";
itemheight="18";
aI("text=Toddler Bed Rails;target=;url=http://www.toddlerbedrailshop.com/;");
aI("text=Toddler Bed Rail;target=;url=Toddler-Bed-Rail.html;");
aI("text=Bed Rails For Toddlers;target=;url=Bed-Rails-For-Toddlers.html;");
aI("text=Site Map;target=;url=sitemap-page-order.html;");
aI("text=Privacy Policy;target=;url=Privacy-Policy.html;");
aI("text=Contact Us;target=;url=Contact-Us.html;");
}


 drawMenus();
