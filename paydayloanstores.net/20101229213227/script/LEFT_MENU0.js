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
image="images/dots1.gif";
offbgcolor="Transparent";
offcolor="#375452";
onbgcolor="#375452";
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
aI("text=Home;target=;url=http://www.paydayloanstores.net/;");
aI("text=Debt Consolidation Programs - Helping to Pay off Payday Loans;target=;url=Debt-Consolidation-Programs-Helping-to-Pay-off-Payday-Loans.html;");
aI("text=EZ Payday Loans;target=;url=EZ-Payday-Loans.html;");
aI("text=My Cash Now;target=;url=My-Cash-Now.html;");
aI("text=Short Term Personal Loans;target=;url=Short-Term-Personal-Loans.html;");
aI("text=Personal Loans Poor Credit;target=;url=Personal-Loans-Poor-Credit.html;");
aI("text=Instant Personal Loans;target=;url=Instant-Personal-Loans.html;");
aI("text=Quick Personal Loan;target=;url=Quick-Personal-Loan.html;");
aI("text=Low Interest Personal Loans;target=;url=Low-Interest-Personal-Loans.html;");
aI("text=Magnum Cash Advance;target=;url=Magnum-Cash-Advance.html;");
aI("text=1 Hour Cash Advance;target=;url=1-Hour-Cash-Advance.html;");
aI("text=Easy Cash Loans;target=;url=Easy-Cash-Loans.html;");
aI("text=Cash Til Payday Loans;target=;url=Cash-Til-Payday-Loans.html;");
}


 drawMenus();
