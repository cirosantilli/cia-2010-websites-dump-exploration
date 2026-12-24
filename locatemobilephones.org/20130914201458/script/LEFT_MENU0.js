_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=-2;
buildafterload="true";


with(menuStyle=new mm_style()){
bordercolor="#ffffff";
borderstyle="solid";
borderwidth="0";
fontfamily="Arial";
fontsize="10pt";
fontstyle="normal";
fontweight="bold";
image="images/dots7.gif";
offbgcolor="Transparent";
offcolor="#375452";
onbgcolor="#5C3747";
oncolor="White";
padding="3";
separatorcolor="White";
separatorsize="1";
subimage="images/arrow.gif";
subimagepadding="2";
overimage="images/whitedots.gif";
imagepadding="6";
itemwidth="175";
}

with(submenuStyle=new mm_style()){
bordercolor="#ffffff";
borderstyle="solid";
borderwidth="4";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontstyle="normal";
offbgcolor="#BABCB1";
offcolor="White";
onbgcolor="#787972";
oncolor="White";
padding="4";
separatorcolor="#787972";
separatorsize="1";
subimage="images/arrow.gif";
subimagepadding="2";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
orientation="vertical";
aI("text=Locate Mobile Phones;target=;url=http://www.locatemobilephones.org/;");
aI("text=Reverse Telephone Search;target=;url=Reverse-Telephone-Search.html;");
aI("text=Cell Phone Listings;target=;url=Cell-Phone-Listings.html;");
aI("text=Reverse Cell Phone Numbers How To Find Them;target=;url=Reverse-Cell-Phone-Numbers-How-To-Find-Them.html;");
aI("text=Reverse Cell Number;target=;url=Reverse-Cell-Number.html;");
aI("text=How to find Cell Phone Numbers;target=;url=How-to-find-Cell-Phone-Numbers.html;");
aI("text=Cell Phone Number Directory;target=;url=Cell-Phone-Number-Directory.html;");
aI("text=Reverse Directory Phone Numbers;target=;url=Reverse-Directory-Phone-Numbers.html;");
aI("text=Contact Us;target=;url=Contact-Us-at-Locate-Mobile-Phone.html;");
aI("text=Privacy Policy;target=;url=Locate-Mobile-Phone-Privacy-Policy.html;");
aI("text=Site Map;target=;url=sitemap-page-order.html;");
}


 drawMenus();
