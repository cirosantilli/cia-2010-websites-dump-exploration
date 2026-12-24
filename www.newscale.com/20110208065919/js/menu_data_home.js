_menuCloseDelay=500;
_menuOpenDelay=150;
_subOffsetTop=0;
_subOffsetLeft=0;




with(menuStyle=new mm_style()){
bordercolor="#f3f3f3";
borderstyle="solid";
borderwidth=0;
fontfamily="Arial, Verdana, Tahoma";
fontsize="11px";
fontstyle="normal";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="#eeeeee";
offcolor="#000000";
onbgcolor="#ddffdd";
oncolor="#000099";
padding=4;
pagebgcolor="#FFFFFF";
pagecolor="black";

}

with(firstStyle=new mm_style()){
bordercolor="#f3f3f3";
borderstyle="solid";
borderwidth=1;
fontfamily="Arial, Verdana, Tahoma";
fontsize="11px";
fontstyle="normal";
headerbgcolor="#ffffff";
headercolor="#000000";
offbgcolor="#e7e7e7";
offcolor="#000000";
onbgcolor="#ff7f00";
oncolor="#ffffff";
padding="4px 4px 4px 8px";
pagebgcolor="#e7e7e7";
pagecolor="black";
separatorcolor="#f3f3f3";
separatorsize=1;
subimagepadding=2;
}


with(milonic=new menuname("products")){
style=firstStyle;
itemwidth=160;
aI("text=Overview - Data Center;url=/products/data_center.html;");
aI("text=Overview - Workplace;url=/products/workplace.html;");
aI("text=Service Portal;url=/products/newscale_service_portal.html;");
aI("text=newScale RequestCenter;url=/products/newscale_requestcenter.html;");
aI("text=newScale LifecycleCenter;url=/products/newscale_lifecyclecenter.html;");
aI("text=newScale PortfolioCenter;url=/products/newscale_portfoliocenter.html;");
aI("text=newScale DemandCenter;url=/products/newscale_demandcenter.html;");
aI("text=Service Catalog Templates;url=/products/service_catalog_templates.html;");
aI("text=Service Integration Hub;url=/products/service_integration.html;");
aI("text=Service Reporting;url=/products/service_reporting.html;");
aI("text=Service Catalog Foundation;url=/products/service_catalogfoundation.html;");
aI("text=Literature Request;url=/products/literature.html;");
}


with(milonic=new menuname("solutions")){
style=firstStyle;
itemwidth=160;
aI("text=Overview;url=/solutions/overview.html;");
aI("text=Self-Service IT;url=/solutions/self_service_IT.html;");
aI("text=Data Center Automation;url=/solutions/datacenterautomation.html;");
aI("text=Virtualization;url=/solutions/virtualizationmanagement.html;");
aI("text=Private Cloud;url=/solutions/private_cloud.html;");
aI("text=Service Catalog and ITIL;url=/solutions/servicecatalogmanagement.html;");
aI("text=Request Management;url=/solutions/request_management.html;");
aI("text=Lifecycle Management;url=/solutions/lifecycle_management.html;");
aI("text=Demand Management;url=/solutions/IT_demand_management.html;");
aI("text=IT Cost Transparency;url=/solutions/IT_cost_transparency.html;");
aI("text=On Demand Webinars;url=/news/webinars.asp;");
aI("text=Literature Request;url=/products/literature.asp;");
}

with(milonic=new menuname("services")){
style=firstStyle;
itemwidth=160;
aI("text=Overview;url=/services/overview.html;");
aI("text=Professional Services;url=/services/professional.html;");
aI("text=Knowledge Services;url=/services/knowledge.html;");
aI("text=Customer Services;url=/services/customer.html;");
aI("text=Customer Support Login;url=/services/login.html;;");
aI("text=Customer Training Registration;url=http://www.register123.com/event/profile/form/index.cfm?PKformID=0x2604912237;;"); 
}

with(milonic=new menuname("customers")){
style=firstStyle;
itemwidth=160;
aI("text=Overview;url=/customers/overview.html;");
aI("text=Case Studies;url=/customers/casestudies.html;");
aI("text=Customer News & Events;url=/customers/news.html;");
}

with(milonic=new menuname("partners")){
style=firstStyle;
itemwidth=160;
aI("text=Overview;url=/partners/overview.html;");
aI("text=Channel Partners;url=/partners/channel.html;");
aI("text=Technology Alliances;url=/partners/technology.html;");
aI("text=Partner Deal Registration;url=/partners/PartnerDealRegistration.html;");
aI("text=Become a Partner;url=/partners/become.html;");
aI("text=Product Library;url=/products/literature.html;");
}

with(milonic=new menuname("news")){
style=firstStyle;
itemwidth=160;
aI("text=What's New;url=/news/whatsnew.html;");
aI("text=Press Releases;url=/news/press.html;");
aI("text=Media Coverage;url=/news/media.html;");
aI("text=On Demand Webinars;url=/news/webinars.html;");
aI("text=Events;url=/news/events.html;");
}

with(milonic=new menuname("company")){
style=firstStyle;
itemwidth=160;
aI("text=Overview;url=/company/overview.html;");
aI("text=Leadership Team;url=/company/leadership.html;");
aI("text=Board of Directors;url=/company/bod.html;");
aI("text=Investors;url=/company/investors.html;");
aI("text=Analyst Coverage;url=/company/analyst.html;");
aI("text=Careers;url=/company/careers.html;");
aI("text=Contact Us;url=/company/contact.html;");
}
drawMenus();

