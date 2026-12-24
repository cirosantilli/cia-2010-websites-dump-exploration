
fixMozillaZIndex=true; //Fixes Z-Index problem  with Mozilla browsers but causes odd scrolling problem, toggle to see if it helps
_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=2;
_subOffsetLeft=-2;




with(menuStyle=new mm_style()){
bordercolor="#296488";
borderstyle="solid";
borderwidth=0;
fontfamily="Tahoma, Geneva, Arial";
fontsize="15px";
fontweight="bold";
image="/images/transparent.gif";
offcolor="#000000";
oncolor="#ffffff";
pagebgcolor="#ffffff";
pagecolor="#ffffff";
separatorimage="/images/transparent.gif";
separatorsize=1;
subimagepadding=2;
itemheight=47;
}

with(menuSub=new mm_style()){
bordercolor="#999999";
borderstyle="solid";
borderwidth=1;
fontfamily="Tahoma, Geneva, Arial";
fontsize="75%";
fontstyle="normal";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="#eeeeee";
offcolor="#000000";
onbgcolor="#954ad9";
oncolor="#ffffff";
padding=4;
pagebgcolor="#cccccc";
pagecolor="black";
separatorcolor="#999999";
separatorsize=1;
subimage="http://img.milonic.com/arrow.gif";
subimagepadding=2;
}


with(milonic=new menuname("Main Menu")){
alwaysvisible=1;
orientation="horizontal";
style=menuStyle;
menuwidth=936;
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_home_on_bg.jpg;pagebgimage=/images/nav_home_on_bg.jpg;text=Home;url=/index.php;pagematch=/index.php;itemwidth=128;padding=0 0 0 46px;");
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_products_on_bg.jpg;pagebgimage=/images/nav_products_on_bg.jpg;text=Products;url=/products;pagematch=/products;itemwidth=140;padding=0 0 0 36px;showmenu=Products");
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_audience_on_bg.jpg;pagebgimage=/images/nav_audience_on_bg.jpg;text=Partners;itemwidth=133;padding=0 0 0 30px;showmenu=Audience");
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_media_on_bg.jpg;pagebgimage=/images/nav_media_on_bg.jpg;text=Media;url=/media;pagematch=/media;itemwidth=133;padding=0 0 0 41px;showmenu=Media");
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_vip_on_bg.jpg;pagebgimage=/images/nav_vip_on_bg.jpg;text=Tech Data;url=/tech;pagematch=/tech;itemwidth=133;padding=0 0 0 30px;showmenu=Tech");
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_about_on_bg.jpg;pagebgimage=/images/nav_about_on_bg.jpg;text=About;url=/about/overview;pagematch=/about;itemwidth=133;padding=0 0 0 40px;showmenu=About");
aI("bgimage=/images/transparent.gif;overbgimage=/images/nav_contact_on_bg.jpg;pagebgimage=/images/nav_contact_on_bg.jpg;text=Contact;url=/contact;pagematch=/contact;itemwidth=130;padding=0 0 0 32px;showmenu=contact");
}

with(milonic=new menuname("Products")){
style=menuSub;

aI("text=ACOUSTIC ISOLATION;url=/products/acoustic_isolation;");aI("text=COPPER SUPPORTS;url=/products/copper_supports;");aI("text=CPVC SUPPORTS;url=/products/cpvc_supports;");aI("text=DWV;url=/products/dwv;");aI("text=ELECTRICAL SUPPORTS;url=/products/electrical_supports;");aI("text=INSERTS &amp; CLAMPS;url=/products/inserts_clamps;");aI("text=OVERHEAD SUPPORTS;url=/products/overhead_supports;");aI("text=PEX SUPPORTS;url=/products/pex_supports;");aI("text=PLENUM SUPPORTS;url=/products/plenum;");aI("text=TELESCOPING SUPPORTS;url=/products/telescoping_supports;");aI("text=WATER/FIRESTOP SLEEVES;url=/products/water_firestop_sleeves;");aI("text=WATER HEATER ACCESSORIES;url=/products/water_heater_accessories;");	}


with(milonic=new menuname("Audience")){
style=menuSub;
itemwidth=130;
aI("text=Distributor;url=/partners/distributor;");aI("text=Contractor;url=/partners/contractor;");aI("text=Engineer;url=/partners/engineer;");aI("text=Architect;url=/partners/architect;");aI("text=Home Owner;url=/partners/home_owner;");aI("text=Rep Agency;url=/partners/rep_agency;");	}
	
	
with(milonic=new menuname("Media")){
style=menuSub;
itemwidth=130;
aI("text=Brochures;url=/media/brochure;");aI("text=Catalogs;url=/media/catalog;");aI("text=List Price Sheets;url=/media/price_sheet;");aI("text=Press Releases;url=/media/press;");aI("text=Articles;url=/media/article;");aI("text=Projects;url=/media/projects;");aI("text=Trade Media;url=/media/trademedia;");aI("text=Videos;url=/media/video;");	}
	
with(milonic=new menuname("Tech")){
style=menuSub;
itemwidth=130;
aI("text=Product Specification Sheets;url=/tech/spec;");aI("text=3-D CAD Drawings;url=/tech/cad;");aI("text=Application Drawings;url=/tech/drawing;");aI("text=Installation Instructions;url=/tech/instructions;");aI("text=Approvals/Listings;url=/tech/listing;");aI("text=Specification Language;url=/tech/language;");aI("text=Detail Pages;url=/tech/detail;");aI("text=Articles;url=/tech/article;");aI("text=Partner in Green Building;url=/tech/partner_in_green_building;");aI("text=VIP Services;url=/tech/vip;");	}
with(milonic=new menuname("About")){
style=menuSub;
itemwidth=130;
aI("text=Overview and Strategy;url=/about/overview;");aI("text=Careers;url=/about/careers;");	}


drawMenus();

