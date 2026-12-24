_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=-2;
buildafterload="true";


with(menuStyle=new mm_style()){
bgimage="images/breeze11.gif";
borderstyle="solid";
fontfamily="Century Gothic";
fontsize="10pt";
fontstyle="normal";
fontweight="bold";
headerbgcolor="#ffffff";
headercolor="#000000";
offcolor="#000000";
separatorcolor="Transparent";
separatorpadding="1";
separatorsize="10";
subimage="images/downboxed.gif";
subimagepadding="5";
itemheight="34";
itemwidth="124";
}

with(submenuStyle=new mm_style()){
bordercolor="#FFFFFF";
borderstyle="solid";
borderwidth="1";
fontfamily="Verdana, Tahoma, Arial";
fontsize="8pt";
fontstyle="normal";
fontweight="normal";
headercolor="#000000";
offbgcolor="#C0C0C0";
offcolor="#FFFFFF";
onbgcolor="#FFFF99";
onborder="1px solid #67A1CE";
oncolor="#000000";
padding="4";
separatorsize="1";
subimage="images/downboxed.gif";
subimagepadding="8";
}

with(milonic=new menuname("Main Menu")){
position="relative";
style=menuStyle;
alwaysvisible="1";
itemwidth="93";
itemheight="16";
aI("text=Puppy Chow Recipe;target=;url=http://www.puppychowrecipes.org/;align=center;");
aI("text=Shortbread Cookie Recipe;target=;url=Shortbread-Cookie-Recipe.html;align=center;");
aI("text=Peanut Butter Cookie Recipe;target=;url=Peanut-Butter-Cookie-Recipe.html;align=center;");
aI("text=Site Map;target=;url=sitemap-page-order.html;align=center;");
aI("text=Contact Us;target=;url=Contact-Us-ay-Puppy-Chow-Recipes.html;align=center;");
aI("text=Privacy Policy;target=;url=Puppy-Chow-Recipes-Privacy-Policy.html;align=center;");
}


 drawMenus();
