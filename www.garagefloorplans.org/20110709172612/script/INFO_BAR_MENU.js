_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=-2;
buildafterload="true";


with(submenuStyle=new mm_style()){
bordercolor="#ACABAB";
borderstyle="solid";
borderwidth="1";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontstyle="normal";
fontweight="normal";
headercolor="#000000";
offbgcolor="#ffffff";
offcolor="#ACABAB";
onbgcolor="#E7E6E7";
oncolor="#FB1901";
outfilter="Blinds( Bands=1,direction=up, duration=0.3)";
overfilter="Blinds( Bands=1,direction=down, duration=0.3)";
padding="4";
separatorcolor="#ffffff";
separatorsize="1";
subimagepadding="8";
imagepadding="8";
}

with(menuStyle=new mm_style()){
align="center";
bordercolor="#ACABAB";
borderstyle="solid";
borderwidth="0";
fontfamily="Verdana, Tahoma, Arial";
fontsize="10pt";
fontstyle="normal";
fontweight="normal";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="Transparent";
offcolor="Black";
onbgcolor="Transparent";
oncolor="#F18500";
outfilter="Fade(Overlap=1.00)";
padding="4";
imagepadding="6";
itemwidth="119";
}

with(milonic=new menuname("Main Menu")){
position="relative";
menuwidth=476;
style=menuStyle;
alwaysvisible="1";
orientation="horizontal";
aI("text=Garage Floor Plans;target=;url=http://www.GarageFloorPlans.org/;");
aI("text=Small Cabin Plans;target=;url=Small-Cabin-Plans.html;");
aI("text=Pole Barn Plans;target=;url=Pole-Barn-Plans.html;");
aI("text=Blueprints for Houses;target=;url=Blueprints-for-Houses.html;");
}


 drawMenus();
