_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=-2;
buildafterload="true";


with(submenuStyle=new mm_style()){
bordercolor="White";
borderstyle="solid";
borderwidth="5";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontstyle="normal";
fontweight="normal";
headercolor="#000000";
offbgcolor="#ffffff";
offcolor="#ACABAB";
onbgcolor="#F18500";
oncolor="White";
outfilter="Blinds( Bands=1,direction=up, duration=0.3)";
overfilter="Blinds( Bands=1,direction=down, duration=0.3)";
padding="4";
separatorcolor="#ffffff";
separatorsize="1";
subimagepadding="8";
imagepadding="8";
}

with(menuStyle=new mm_style()){
align="right";
bordercolor="#ACABAB";
borderstyle="solid";
borderwidth="0";
fontfamily="Verdana, Tahoma, Arial";
fontsize="11pt";
fontstyle="normal";
fontweight="normal";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="#71B632";
offcolor="White";
onbgcolor="#AFAFAF";
oncolor="Black";
outfilter="Fade(Overlap=1.00)";
padding="12";
separatorcolor="Transparent";
separatorsize="3";
imagepadding="6";
itemwidth="220";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
aI("text=Garage Floor Plans;target=;url=http://www.GarageFloorPlans.org/;");
aI("text=Modular Home Floor Plans;target=;url=Modular-Home-Floor-Plans.html;");
aI("text=Small Cabin Plans;target=;url=Small-Cabin-Plans.html;");
aI("text=Carriage House Plans;target=;url=Carriage-House-Plans.html;");
aI("text=Pole Barn Plans;target=;url=Pole-Barn-Plans.html;");
aI("text=Blueprints for Houses;target=;url=Blueprints-for-Houses.html;");
aI("text=Contact Us;target=;url=Garage-Floor-Plans-Contact-Us.html;");
aI("text=Site Map;target=;url=sitemap-page-order.html;");
aI("text=Privacy Policy;target=;url=Garage-Floor-Plans-Privacy-Policy.html;");
}


 drawMenus();
