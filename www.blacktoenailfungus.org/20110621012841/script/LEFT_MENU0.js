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
onbgcolor="#C13F3F";
oncolor="White";
padding="10";
separatorcolor="White";
separatorsize="30";
subimage="images/white_arrow.gif";
subimagepadding="6";
itemwidth="215";
}

with(submenuStyle=new mm_style()){
bordercolor="White";
borderstyle="solid";
borderwidth="3";
fontfamily="Arial";
fontsize="8pt";
fontstyle="bold";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="White";
offcolor="Black";
onbgcolor="#A0A76D";
oncolor="#000000";
padding="4";
subimage="images/white_arrow.gif";
subimagepadding="5";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
aI("text=Black Toenail Fungus;target=;url=http://www.blacktoenailfungus.org/;");
aI("text=Nail Fungus Medication;target=;url=Nail-Fungus-Medication.html;");
aI("text=Finger Nail Fungus;target=;url=Finger-Nail-Fungus.html;");
aI("text=Toe Fungus Treatment;target=;url=Toe-Fungus-Treatment.html;");
aI("text=ToeNail Fungus Remedy;target=;url=ToeNail-Fungus-Remedy.html;");
aI("text=Site Map;target=;url=sitemap-page-order.html;");
aI("text=Contact Us;target=;url=Black-Toenail-Fungus-Contact-Us.html;");
aI("text=Privacy Policy;target=;url=Black-Toenail-Fungus-Privacy-Policy.html;");
}


 drawMenus();
