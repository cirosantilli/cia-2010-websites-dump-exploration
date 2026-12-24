
<html>
<head>

<title>Welcome</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<link rel="stylesheet" href="includes/gblHLinks.css" type="text/css">
<link rel="stylesheet" href="includes/gblHLinks.css" type="text/css">
</head>

<body bgcolor="#FFFFFF" text="#000000">
<table width="775" border="0" cellspacing="0" cellpadding="0">
  <tr valign="top"> 
    <td colspan="3" height="150"> <a name="tp" id="tp"></a>
      <SCRIPT LANGUAGE="JavaScript">
<!-- Begin
//slider's width
var swidth=167
//slider's height
var sheight=48
//slider's speed
var sspeed=1
//messages: change to your own; use as many as you'd like; set up Hyperlinks to URLs as you normally do: <a target=... href="... URL ...">..message..</a>
var singletext=new Array()
var str


str = '<span class="Alert"><b><u>Swine Flu - Pandemic Influenza A (H1N1)</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1NE" ><span class="normjustify">News & Reports</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1SU" ><span class="normjustify">Situation Reports</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1MR" ><span class="normjustify">Swine Flu - Meeting Reports</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1GD" ><span class="normjustify">Swine Flu - Guidance Documents</span></a><br>'
singletext[0]= str

/*str = '<span class="Alert"><b><u>SARS</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSAGUI" ><span class="normjustify">Guidelines</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSANW" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSACP" ><span class="normjustify">Coronavirus Pictures</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSAIL" ><span class="normjustify">Important Links</span></a>'
singletext[0]= str*/

/*str = '<span class="Alert"><b><u>HIV/AIDS</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVNE" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVAG" ><span class="normjustify">HIV/AIDS In General</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVFS" ><span class="normjustify">Fact Sheets</span></a><br>'
singletext[5]= str

/*
str = '<span class="Alert"><b><u> China Earthquake And Floods</u></b><br></span>'
str = str + '<a href="/C&cat=HCCEF&lang=EN#HCCENW" ><span class="normjustify">News</span></a><br>'
singletext[3]= str */
/*str = '<span class="Alert"><b><u>Iran Crisis</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCIED&lang=EN#HCIEDNW" ><span class="normjustify">News</span></a><br>'
singletext[0]= str*/

/*str = '<span class="Alert"><b><u>SRI LANKA FLOODS</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSRI&lang=EN#HCSRIIL" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSRI&lang=EN#HCSRIIL" ><span class="normjustify">Important Links</span></a><br>'
singletext[1]= str


str = '<span class="Alert"><b><u>ALGERIA EARTHQUAKE</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCALEQ&lang=EN#HCALNW" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCALEQ&lang=EN#HCALIL" ><span class="normjustify">Important Links</span></a><br>'


singletext[1]= str */




if (singletext.length>1)
i=1
else
i=0
function start(){
if (document.all){
ieslider1.style.top=sheight
iemarquee(ieslider1)
}
else if (document.layers){
document.ns4slider.document.ns4slider1.top=sheight
document.ns4slider.document.ns4slider1.visibility='show'
ns4marquee(document.ns4slider.document.ns4slider1)
}
else if (document.getElementById&&!document.all){
document.getElementById('ns6slider1').style.top=sheight
ns6marquee(document.getElementById('ns6slider1'))
}
}
function iemarquee(whichdiv){
iediv=eval(whichdiv)
if (iediv.style.pixelTop>0&&iediv.style.pixelTop<=sspeed){
iediv.style.pixelTop=0
setTimeout("iemarquee(iediv)",150)
}
if (iediv.style.pixelTop>=sheight*-1){
iediv.style.pixelTop-=sspeed
setTimeout("iemarquee(iediv)",150)
}
else{
iediv.style.pixelTop=sheight
iediv.innerHTML=singletext[i]
if (i==singletext.length-1)
i=0
else
i++
}
}
function ns4marquee(whichlayer){
ns4layer=eval(whichlayer)
if (ns4layer.top>0&&ns4layer.top<=sspeed){
ns4layer.top=0
setTimeout("ns4marquee(ns4layer)",150)
}
if (ns4layer.top>=sheight*-1){
ns4layer.top-=sspeed
setTimeout("ns4marquee(ns4layer)",150)
}
else{
ns4layer.top=sheight
ns4layer.document.write(singletext[i])
ns4layer.document.close()
if (i==singletext.length-1)
i=0
else
i++
}
}
function ns6marquee(whichdiv){
ns6div=eval(whichdiv)
if (parseInt(ns6div.style.top)>0&&parseInt(ns6div.style.top)<=sspeed){
ns6div.style.top=0
setTimeout("ns6marquee(ns6div)",150)
}
if (parseInt(ns6div.style.top)>=sheight*-1){
ns6div.style.top=parseInt(ns6div.style.top)-sspeed
setTimeout("ns6marquee(ns6div)",150)
}
else{
ns6div.style.top=sheight
ns6div.innerHTML=singletext[i]
if (i==singletext.length-1)
i=0
else
i++
}
}
//  End -->
</script>
<script language="JavaScript">
<!--
function MM_reloadPage(init) {  //reloads the window if Nav4 resized
  if (init==true) with (navigator) {if ((appName=="Netscape")&&(parseInt(appVersion)==4)) {
    document.MM_pgW=innerWidth; document.MM_pgH=innerHeight; onresize=MM_reloadPage; }}
  else if (innerWidth!=document.MM_pgW || innerHeight!=document.MM_pgH) location.reload();
}
MM_reloadPage(true);
// -->
</script>

<script language="JavaScript" type="text/JavaScript">
<!--
function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}

function MM_nbGroup(event, grpName) { //v6.0
  var i,img,nbArr,args=MM_nbGroup.arguments;
  if (event == "init" && args.length > 2) {
    if ((img = MM_findObj(args[2])) != null && !img.MM_init) {
      img.MM_init = true; img.MM_up = args[3]; img.MM_dn = img.src;
      if ((nbArr = document[grpName]) == null) nbArr = document[grpName] = new Array();
      nbArr[nbArr.length] = img;
      for (i=4; i < args.length-1; i+=2) if ((img = MM_findObj(args[i])) != null) {
        if (!img.MM_up) img.MM_up = img.src;
        img.src = img.MM_dn = args[i+1];
        nbArr[nbArr.length] = img;
    } }
  } else if (event == "over") {
    document.MM_nbOver = nbArr = new Array();
    for (i=1; i < args.length-1; i+=3) if ((img = MM_findObj(args[i])) != null) {
      if (!img.MM_up) img.MM_up = img.src;
      img.src = (img.MM_dn && args[i+2]) ? args[i+2] : ((args[i+1])? args[i+1] : img.MM_up);
      nbArr[nbArr.length] = img;
    }
  } else if (event == "out" ) {
    for (i=0; i < document.MM_nbOver.length; i++) {
      img = document.MM_nbOver[i]; img.src = (img.MM_dn) ? img.MM_dn : img.MM_up; }
  } else if (event == "down") {
    nbArr = document[grpName];
    if (nbArr)
      for (i=0; i < nbArr.length; i++) { img=nbArr[i]; img.src = img.MM_up; img.MM_dn = 0; }
    document[grpName] = nbArr = new Array();
    for (i=2; i < args.length-1; i+=2) if ((img = MM_findObj(args[i])) != null) {
      if (!img.MM_up) img.MM_up = img.src;
      img.src = img.MM_dn = (args[i+1])? args[i+1] : img.MM_up;
      nbArr[nbArr.length] = img;
  } }
}
//-->
</script>
<body leftmargin="0" topmargin="0" onLoad="MM_preloadImages('../images/top-menu-5-down.gif','../images/top-menu-5-over.gif','images/franchise-1-down.gif','images/franchise-1-over.gif','../images/top-menu-7-down.gif','../images/top-menu-7-over.gif','/images/Charitys-2-down.gif','/images/Charitys-2-over.gif','../images/top-menu-8-down.gif','../images/top-menu-8-over.gif','../images/top-menu-6-down.gif','../images/top-menu-6-over.gif')">
<div id="Layer1" style="position:absolute; left:5px; top:32px; width:109px; height:74px; z-index:1"><img src="../images/GHL-LOGO-animation3.gif"></div>
<table border="0" cellpadding="0" cellspacing="0" width="770">
  <p><a name="Top"></a></p>
  <tr> 
    <td width="176"><img src="../images/spacer.gif" width="176" height="1" border="0"></td>
    <td width="65"><img src="../images/spacer.gif" width="37" height="1" border="0"></td>
    <td><img src="../images/spacer.gif" width="342" height="1" border="0"></td>
    <td width="82"><img src="../images/spacer.gif" width="43" height="1" border="0"></td>
    <td width="82"><img src="../images/spacer.gif" width="42" height="1" border="0"></td>
    <td width="79"><img src="../images/spacer.gif" width="45" height="1" border="0"></td>
    <td width="79"><img src="../images/spacer.gif" width="45" height="1" border="0"></td>
    <td width="79"><img src="../images/spacer.gif" width="45" height="1" border="0"></td>
    <td width="79"><img src="../images/spacer.gif" width="1" height="1" border="0"></td>
  </tr>
  <tr> 
    <td width="176" rowspan="3" valign="top"><img name="topmenu1" src="../images/top-menu-1.gif" width="176" height="150"></td>
    <td rowspan="2" width="65" bgcolor="#0000FF"><img name="topmenu2" src="../images/top-menu-2.gif" width="37" height="75"></td>
    <td colspan="6" align="right" bgcolor="#0000FF"><table width="300" border="0" cellspacing="0" cellpadding="0">
        <tr> 
          <td bgcolor="#0000FF"><a href="../default.asp" target="_top"  onClick="MM_nbGroup('down','navbar1','topmenu5','../images/top-menu-5-down.gif',1);"  onMouseOver="MM_nbGroup('over','topmenu5','../images/top-menu-5-over.gif','../images/top-menu-5-down.gif',1);" onMouseOut="MM_nbGroup('out');" ><img name="topmenu5" src="../images/top-menu-5.gif" width="42" height="47" border="0"></a></td>
          <td bgcolor="#0000FF"><a href="../FranciseRegistration.asp" target="_top"  onClick="MM_nbGroup('down','navbar1','franchise1','images/franchise-1-down.gif',1);"  onMouseOver="MM_nbGroup('over','franchise1','images/franchise-1-over.gif','images/franchise-1-down.gif',1);" onMouseOut="MM_nbGroup('out');" ><img name="franchise1" src="/images/franchise-1.gif" width="47" height="47" border="0"></a></td>
          <td bgcolor="#0000FF"><a href="aboutus.asp" target="_top"  onClick="MM_nbGroup('down','navbar1','topmenu7','../images/top-menu-7-down.gif',1);"  onMouseOver="MM_nbGroup('over','topmenu7','../images/top-menu-7-over.gif','../images/top-menu-7-down.gif',1);" onMouseOut="MM_nbGroup('out');" ><img name="topmenu7" src="../images/top-menu-7.gif" width="45" height="47" border="0"></a></td>
          <td bgcolor="#0000FF" valign="bottom"><a href="Registration.asp?val=OG&cat=OGCHF" target="_top"  onClick="MM_nbGroup('down','navbar1','Charity-2','/images/Charitys-2-down.gif',1);"  onMouseOver="MM_nbGroup('over','Charity-2','/images/Charitys-2-over.gif','/images/Charitys-2-down.gif',1);" onMouseOut="MM_nbGroup('out');" ><img name="Charity-2" src="/images/Charitys-2.gif" width="51" height="44" border="0" align="bottom"></a></td>
          <td align="center" valign="bottom" bgcolor="#0000FF"><a href="services.asp" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','service-2','../images/service-2-over.jpg','../images/service-2-down.jpg',1);"  onClick="MM_nbGroup('down','navbar1','service-2','../images/service-2-down.jpg',1);" ><img name="service-2" src="../images/service-2.jpg" width="51" height="44" border="0"></a></td>
		  <td bgcolor="#0000FF"><a href="Registration.asp" target="_top"  onClick="MM_nbGroup('down','navbar1','topmenu8','../images/top-menu-8-down.gif',1);"  onMouseOver="MM_nbGroup('over','topmenu8','../images/top-menu-8-over.gif','../images/top-menu-8-down.gif',1);" onMouseOut="MM_nbGroup('out');" ><img name="topmenu8" src="../images/top-menu-8.gif" width="45" height="47" border="0"></a></td>
          <td bgcolor="#0000FF"><a href="contact.asp" target="_top"  onClick="MM_nbGroup('down','navbar1','topmenu6','../images/top-menu-6-down.gif',1);"  onMouseOver="MM_nbGroup('over','topmenu6','../images/top-menu-6-over.gif','../images/top-menu-6-down.gif',1);" onMouseOut="MM_nbGroup('out');" ><img name="topmenu6" src="../images/top-menu-6.gif" width="45" height="47" border="0"></a></td>
        </tr>
      </table> </td>
  </tr>
  <tr> 
    <td colspan="6" bgcolor="#0000FF"><img src="../images/spacer.gif" width="1" height="28" border="0"></td>
  </tr>
  <tr> 
    <td colspan="7" bgcolor="#FFFFFF" class="normleft" align="center" valign="top"> 
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr> 
          <td align="left">&nbsp;</td>
          <td align="left" valign="top"> <table width="100%" cellspacing="0">
              
            </table></td>
        </tr>
      </table></td>
    <td width="79"><img src="../images/spacer.gif" width="1" height="75" border="0"></td>
  </tr>
</table>

    </td>
  </tr>
  <tr> 
    <td width="150" rowspan="2" valign="top"> 
      <SCRIPT LANGUAGE="JavaScript">
<!-- Begin
//slider's width
var swidth=167
//slider's height
var sheight=48
//slider's speed
var sspeed=1
//messages: change to your own; use as many as you'd like; set up Hyperlinks to URLs as you normally do: <a target=... href="... URL ...">..message..</a>
var singletext=new Array()
var str


str = '<span class="Alert"><b><u>Swine Flu - Pandemic Influenza A (H1N1)</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1NE" ><span class="normjustify">News & Reports</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1SU" ><span class="normjustify">Situation Reports</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1MR" ><span class="normjustify">Swine Flu - Meeting Reports</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCH1N1&lang=EN#HCH1N1GD" ><span class="normjustify">Swine Flu - Guidance Documents</span></a><br>'
singletext[0]= str

/*str = '<span class="Alert"><b><u>SARS</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSAGUI" ><span class="normjustify">Guidelines</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSANW" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSACP" ><span class="normjustify">Coronavirus Pictures</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSARS&lang=EN#HCSAIL" ><span class="normjustify">Important Links</span></a>'
singletext[0]= str*/

/*str = '<span class="Alert"><b><u>HIV/AIDS</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVNE" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVAG" ><span class="normjustify">HIV/AIDS In General</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVFS" ><span class="normjustify">Fact Sheets</span></a><br>'
singletext[5]= str

/*
str = '<span class="Alert"><b><u> China Earthquake And Floods</u></b><br></span>'
str = str + '<a href="/C&cat=HCCEF&lang=EN#HCCENW" ><span class="normjustify">News</span></a><br>'
singletext[3]= str */
/*str = '<span class="Alert"><b><u>Iran Crisis</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCIED&lang=EN#HCIEDNW" ><span class="normjustify">News</span></a><br>'
singletext[0]= str*/

/*str = '<span class="Alert"><b><u>SRI LANKA FLOODS</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSRI&lang=EN#HCSRIIL" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCSRI&lang=EN#HCSRIIL" ><span class="normjustify">Important Links</span></a><br>'
singletext[1]= str


str = '<span class="Alert"><b><u>ALGERIA EARTHQUAKE</u></b><br></span>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCALEQ&lang=EN#HCALNW" ><span class="normjustify">News</span></a><br>'
str = str + '<a href="/Issues_list.asp?val=HC&cat=HCALEQ&lang=EN#HCALIL" ><span class="normjustify">Important Links</span></a><br>'


singletext[1]= str */




if (singletext.length>1)
i=1
else
i=0
function start(){
if (document.all){
ieslider1.style.top=sheight
iemarquee(ieslider1)
}
else if (document.layers){
document.ns4slider.document.ns4slider1.top=sheight
document.ns4slider.document.ns4slider1.visibility='show'
ns4marquee(document.ns4slider.document.ns4slider1)
}
else if (document.getElementById&&!document.all){
document.getElementById('ns6slider1').style.top=sheight
ns6marquee(document.getElementById('ns6slider1'))
}
}
function iemarquee(whichdiv){
iediv=eval(whichdiv)
if (iediv.style.pixelTop>0&&iediv.style.pixelTop<=sspeed){
iediv.style.pixelTop=0
setTimeout("iemarquee(iediv)",150)
}
if (iediv.style.pixelTop>=sheight*-1){
iediv.style.pixelTop-=sspeed
setTimeout("iemarquee(iediv)",150)
}
else{
iediv.style.pixelTop=sheight
iediv.innerHTML=singletext[i]
if (i==singletext.length-1)
i=0
else
i++
}
}
function ns4marquee(whichlayer){
ns4layer=eval(whichlayer)
if (ns4layer.top>0&&ns4layer.top<=sspeed){
ns4layer.top=0
setTimeout("ns4marquee(ns4layer)",150)
}
if (ns4layer.top>=sheight*-1){
ns4layer.top-=sspeed
setTimeout("ns4marquee(ns4layer)",150)
}
else{
ns4layer.top=sheight
ns4layer.document.write(singletext[i])
ns4layer.document.close()
if (i==singletext.length-1)
i=0
else
i++
}
}
function ns6marquee(whichdiv){
ns6div=eval(whichdiv)
if (parseInt(ns6div.style.top)>0&&parseInt(ns6div.style.top)<=sspeed){
ns6div.style.top=0
setTimeout("ns6marquee(ns6div)",150)
}
if (parseInt(ns6div.style.top)>=sheight*-1){
ns6div.style.top=parseInt(ns6div.style.top)-sspeed
setTimeout("ns6marquee(ns6div)",150)
}
else{
ns6div.style.top=sheight
ns6div.innerHTML=singletext[i]
if (i==singletext.length-1)
i=0
else
i++
}
}
//  End -->
</script>
<link href="gblHLinks.css" rel="stylesheet" type="text/css">
<body leftmargin="0" topmargin="0" >
<table border="0" cellpadding="0" cellspacing="0" width="176" >
  <tr> 
    <td><img src="/images/spacer.gif" width="150" height="1" border="0"></td>
    <td><img src="/images/spacer.gif" width="1" height="1" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_conferences.asp?val=CF" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu1','/images/leftmenu-1-over.gif','/images/leftmenu-1-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu1','/images/leftmenu-1-down.gif',1);" ><img name="leftmenu1" src="/images/leftmenu-1.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_organisations.asp?val=OG" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu2','/images/leftmenu-2-over.gif','/images/leftmenu-2-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu2','/images/leftmenu-2-down.gif',1);" ><img name="leftmenu2" src="/images/leftmenu-2.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_equipment.asp?val=EQ" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu3','/images/leftmenu-3-over.gif','/images/leftmenu-3-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu3','/images/leftmenu-3-down.gif',1);" ><img name="leftmenu3" src="/images/leftmenu-3.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_research.asp?val=RS" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu4','/images/leftmenu-4-over.gif','/images/leftmenu-4-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu4','/images/leftmenu-4-down.gif',1);" ><img name="leftmenu4" src="/images/leftmenu-4.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_pharmaceuticals.asp?val=PH" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu5','/images/leftmenu-5-over.gif','/images/leftmenu-5-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu5','/images/leftmenu-5-down.gif',1);" ><img name="leftmenu5" src="/images/leftmenu-5.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_hospitals.asp?val=HS" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu8','/images/leftmenu-8-over.gif','/images/leftmenu-8-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu8','/images/leftmenu-8-down.gif',1);" ><img name="leftmenu8" src="/images/leftmenu-8.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_doctors.asp?val=DOC" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu7','/images/leftmenu-7-over.gif','/images/leftmenu-7-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu7','/images/leftmenu-7-down.gif',1);" ><img name="leftmenu7" src="/images/leftmenu-7.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td><a href="/main_ehealth.asp?val=EH" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','leftmenu6','/images/leftmenu-6-over.gif','/images/leftmenu-6-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','leftmenu6','/images/leftmenu-6-down.gif',1);" ><img name="leftmenu6" src="/images/leftmenu-6.gif" width="150" height="34" border="0"></a></td>
    <td><img src="/images/spacer.gif" width="1" height="34" border="0"></td>
  </tr>
  <tr> 
    <td height="16"><a href="../GeneAlliance/default.asp" onMouseOut="MM_nbGroup('out');"  onMouseOver="MM_nbGroup('over','generesearchasp','/images/gene-research.asp-over.gif','/images/gene-research.asp-down.gif',1);"  onClick="MM_nbGroup('down','navbar1','generesearchasp','/images/gene-research.asp-down.gif',1);" ><img name="generesearchasp" src="/images/gene-research.asp.gif" width="150" height="34" border="0"></a></td>
    <td height="16">&nbsp;</td>
  </tr>
  <tr> 
    <td>&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
  <tr> 
    <td><table width="174" border="0" align="center" cellpadding="0" cellspacing="0">
        <tr> 
          <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tr> 
                <td width="148"><img src="../images/HealthIssues/healthissues-1.gif" width="148" height="22"></td>
                <td background="../images/HealthIssues/healthissues-2.gif" width="100%">&nbsp;</td>
                <td width="9"><img src="../images/HealthIssues/healthissues-3.gif" width="9" height="22"></td>
              </tr>
            </table></td>
        </tr>
        <tr> 
          <td bgcolor="#F8F8FF" > 
		  <div align="left" class="tab1">
		   <span style="borderWidth:0; borderColor:blue; width:167; height:50;" > 
              <ilayer id="ns4slider" width="&{swidth};" height="&{sheight};"> 
        	      <layer id="ns4slider1" height="&{sheight};" onMouseOver="sspeed=0;" onMouseOut="sspeed=0.5"> 
              		<script language="JavaScript">
						if (document.layers)
							document.write(singletext[0])
					</script>
              	  </layer>
				  
            	  <script language="JavaScript">
					if (document.all){
						document.writeln('<div style="position:relative;overflow:hidden;width:'+swidth+';height:'+sheight+';clip:rect(0 '+swidth+' '+sheight+' 0);border:0 solid red;" onmouseover="sspeed=0;" onmouseout="sspeed=2">')
						document.writeln('<div id="ieslider1" style="position:relative;width:'+swidth+';">')
						document.write(singletext[0])
						document.writeln('</div></div>')
					}
					if(document.getElementById&&!document.all){
						document.writeln('<div style="position:relative;overflow:hidden;width:'+swidth+';height:'+sheight+';clip:rect(0 '+swidth+' '+sheight+' 0);border:0px solid red;" onmouseover="sspeed=0;" onmouseout="sspeed=2">')
						document.writeln('<div id="ns6slider1" style="position:relative;width:'+swidth+';">')
						document.write(singletext[0])
						document.writeln('</div></div>')
					}
				</script>
				
              </span></div></td>
        </tr>
      </table></td>
    <td>&nbsp;</td>
  </tr>
  <tr> 
    <td><table width="175" border="0" cellpadding="1" cellspacing="1">
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF"> 
          <td height="20" class="tab1"><a href="/services_list.asp?val=PL&con=&Lang=EN&Page=&cat=&dteStart=&dteEnd=">Health 
            Policy</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF"> 
          <td height="20" class="tab1"><a href="/services_list.asp?val=HG&con=&Lang=EN&Page=&cat=&dteStart=&dteEnd=">Health 
            Governance</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF"> 
          <td height="20" bgcolor="#F8F8FF" class="tab1"><a href="/services_list.asp?val=GH&con=&Lang=EN&Page=&cat=&dteStart=&dteEnd=">Gender 
            &amp; Health</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF"> 
          <td height="20" class="tab1"><a href="/services_list.asp?val=HE&con=&Lang=EN&Page=&cat=&dteStart=&dteEnd=">Health 
            &amp; The Environment</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="20" class="tab1"><a href="http://www.globalhealthlinks.org/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVNE">HIV/AIDS</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="20" class="tab1"><table width="98%"  border="0" cellspacing="0" cellpadding="0">
            <tr>
              <td width="8%"><p><strong>o</strong></p></td>
              <td width="92%"><a href="http://www.globalhealthlinks.org/Issues_list.asp?val=HC&cat=HCHIV&lang=EN#HCHIVNE">News &amp; Articles</a></td>
            </tr>
            <tr>
              <td><strong>o</strong></td>
              <td><span class="style11"><a href="http://www.globalhealthlinks.org/Facts.asp">Facts &amp; Figures</a></span></td>
            </tr>
            <tr>
              <td><strong>o</strong></td>
              <td><a href="http://www.globalhealthlinks.org/HIVPUBLICATIONS.asp">Publications</a></td>
            </tr>
            <tr>
              <td><strong>o</strong></td>
              <td><a href="http://www.globalhealthlinks.org/hivevents.asp">HIV/AIDS Events</a></td>
            </tr>
            <tr>
              <td><strong>o</strong></td>
              <td><a href="http://www.worldaidscampaign.org/en/content/download/60600/624589/file/posters_english.pdf" target="_blank">World Aids Day Poster </a></td>
            </tr>
          </table></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF"> 
          
        <td height="20" class="tab1"><a href="WHOMettings.asp">International Meetings</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="20" class="tab1"><a href="/whopresrel.asp">WHO Press Releases</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="20" class="tab1"><a href="/NewsArchive.asp">News Archive</a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="20" class="tab1"><strong><a href="/UsefullLinks.asp">Useful links</a></strong></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="20" class="tab1"><a href="/HealthResources.asp">Health Resource</a></td>
        </tr>
  <!--      <tr align="left" valign="top" class="text" bgcolor="#F8F8FF"> 
          <td height="21" class="tab1"><a href="NewsAbtracts.asp">News Articles 
            </a></td>
        </tr>
        <tr align="left" valign="top" class="text" bgcolor="#F8F8FF">
          <td height="21" class="tab1"><a href="medicaltechnology.asp">New Medical 
            Technology</a></td>
        </tr> -->
      </table></td>
    <td>&nbsp;</td>
  </tr>
  <tr> 
    <td>&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
  <tr> 
    <td><div align="center"><a href="../Login.asp"><img src="..//images/login.jpg" border="0"></a></div></td>
    <td>&nbsp;</td>
  </tr>
  <tr> 
    <td>&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
  <tr> 
    <td align="center" valign="top">&nbsp; 
    </td>
    <td>&nbsp;</td>
  </tr>
  <tr>
    <td>&nbsp;</td>
    <td>&nbsp;</td>
  </tr>
</table>
  
    </td>
    <td valign="top"> 
      <table width="100%" border="0" cellspacing="0" cellpadding="0" >
        <tr> 
          <td colspan="3" valign="top" class="bold" background="images/GHL-logo-watermark.jpg"> 
            <table  border="0" cellpadding="0" cellspacing="0" >
              <tr align="center" valign="top">
                <td colspan="3" class="bold"><div align="center"><a href="aboutus.asp#mission">Our 
                    Mission</a> | <a href="aboutus.asp#org">Our Organisation</a> 
                    | <a href="aboutus.asp#charity">Healthcare Charity</a> | <a href="aboutus.asp#ict">ICT 
                    Healthcare Solutions</a></div></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3"><font size="3" class="head1">OUR MISSION<a name="misson"></a></font></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" height="5">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td>&nbsp;</td>
                <td width="18"><img src="images/bullet.gif"></td>
                <td class="norm" width="502">We aim to provide an arena for dissemination 
                  of information-via web based electronic networking facilities. 
                </td>
              </tr>
              <tr valign="top"> 
                <td height="5" colspan="2"></td>
                <td class="norm" width="502" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td>&nbsp;</td>
                <td><img src="images/bullet.gif"></td>
                <td class="norm" width="502">To thus establish and strengthen 
                  a collaborative network of mutually supportive healthcare personnel., 
                  and to encourage critical discussion and further education.., 
                </td>
              </tr>
              <tr valign="top"> 
                <td height="5" colspan="2"></td>
                <td class="norm" width="502" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td>&nbsp;</td>
                <td><img src="images/bullet.gif"></td>
                <td class="norm" width="502">We aim to build healthcare capacity 
                  and forge links between developed and developing countries.</td>
              </tr>
              <tr valign="top"> 
                <td height="5" colspan="2"></td>
                <td class="norm" width="502" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td>&nbsp;</td>
                <td width="18"><img src="images/bullet.gif"></td>
                <td class="norm" width="502">Thus we ultimately hope to contribute, 
                  albeit in a small way, towards the achievement of global health 
                  equity.</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" height="5"><font size="2" class="head1"><a name="org"></a></font></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3"><font size="2" class="head1">OUR ORGANISATION</font></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" height="5">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm">The international coordinating centre 
                  of <a href="http://www.globalhealthlinks.org">www.globalhealthlinks.org™</a> 
                  is based in the United Kingdom. </td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm">Contact us on : <a href="mailto:info@globalhealthlinks.org">info@globalhealthlinks.org</a></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm">Regional centres are being established 
                  in the USA and Canada, Europe, South America, South East Asia, 
                  Far East Asia, Africa and Australasia.</td>
              </tr>
              <tr> 
                <td colspan="3" height="5" class="bold"></td>
              </tr>
              <tr> 
                <td colspan="3" height="5" class="bold">We are supported by</td>
              </tr>
              <tr> 
                <td width="13" height="5"></td>
                <td height="5" width="10"></td>
                <td height="5" class="norm" width="502"></td>
              </tr>
              <tr> 
                <td width="13" height="5"></td>
                <td height="5" width="18"><img src="images/bullet.gif" width="10" height="10"></td>
                <td height="5" class="norm" width="502">A Board of Directors</td>
              </tr>
              <tr> 
                <td height="5" width="13"></td>
                <td height="5" width="10"></td>
                <td height="5" class="norm" width="502"></td>
              </tr>
              <tr> 
                <td height="5" width="13"></td>
                <td height="5" width="10"><img src="images/bullet.gif" width="10" height="10"></td>
                <td height="5" class="norm" width="502">An International Advisory 
                  Council</td>
              </tr>
              <tr> 
                <td height="5" width="13"></td>
                <td height="5" width="10"></td>
                <td height="5" class="norm" width="502"></td>
              </tr>
              <tr> 
                <td height="5" width="13"></td>
                <td height="5" width="10"><img src="images/bullet.gif" width="10" height="10"></td>
                <td height="5" class="norm" width="502">Country and Regional Representatives</td>
              </tr>
              <tr> 
                <td height="5" width="13"></td>
                <td height="5" width="10"></td>
                <td height="5" class="norm" width="502"></td>
              </tr>
              <tr> 
                <td height="5" width="13"></td>
                <td height="5" width="10"><img src="images/bullet.gif" width="10" height="10"></td>
                <td height="5" class="norm" width="502">Healthcare Specialists 
                  in Relevant Fields</td>
              </tr>
            </table></td>
        </tr>
        <tr> 
          <td valign="top" colspan="3"  > <table width="100%" height="100%" border="0" cellpadding="0" cellspacing="0">
              <tr valign="top"> 
                <td colspan="2">&nbsp;</td>
                <td colspan="2" class="norm"><div align="right"><a href="aboutus.asp#tp">Go 
                    to Top</a></div></td>
              </tr>
              <tr valign="top"> 
                <td colspan="4"><font size="2" class="head1">OUR HEALTHCARE CHARITY</font> 
                  <a name="charity"></a> </td>
              </tr>
              <tr valign="top"> 
                <td colspan="4">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td colspan="4" class="norm">A proportion of profits of <a href="http://www.globalhealthlinks.org">www.globalhealthlinks.org™</a> 
                  will contribute to the <span class="bold">www.globalhealthlinks.org™ 
                  Healthcare Charity</span>. </td>
              </tr>
              <tr valign="top"> 
                <td colspan="4" class="norm">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td colspan="4" class="norm">The <a href="http://www.globalhealthlinks.org">www.globalhealthlinks.org™</a> 
                  charitable arm will focus on the support of health promotion 
                  programmes and the adoption of appropriate and effective intervention 
                  strategies in,</td>
              </tr>
              <tr valign="top"> 
                <td colspan="4" class="norm">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td width="20" class="norm">&nbsp;</td>
                <td width="18" class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Communicable Diseases-Aids, TB, and 
                  Malaria</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td width="457" class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm"><font size="1" class="norm">Genetics-Capacity 
                  Building in Molecular Biology and , Proteogenomics</font></td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td width="457" class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Non-Comunicable Diseases-Cardiovasular, 
                  Endocrine and Renal, with particular regard to their established 
                  prevalence in developed countries, and the rising pandemic of 
                  these diseases in developing countries</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td width="457" class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">We aim to maintain a particular focus 
                  in vulnerable and marginalised groups -<br> <span class="bold"> 
                  the Elderly; Children; and the Disabled Worldwide.</span></td>
              </tr>
              <tr> 
                <td colspan="10"><div align="right"><a href="aboutus.asp#tp">Go 
                    to Top</a> </div></td>
              </tr>
            </table></td>
        </tr>
        <tr> 
          <td valign="top" colspan="3"  ><table width="100%" height="100%" border="0" cellpadding="0" cellspacing="0">
              <tr valign="top"> 
                <td colspan="2">&nbsp;</td>
                <td colspan="2" class="norm">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td colspan="4"><font size="2" class="head1">I. C. T. HEALTHCARE 
                  SOLUTIONS<a name="ict"></a></font></td>
              </tr>
              <tr valign="top"> 
                <td colspan="4">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td colspan="4" class="norm">In concert with our aims of capacity 
                  building, the www.globalhealthlinks.org partnership also develops 
                  specialised healthcare software in developing countries in the 
                  following areas:-</td>
              </tr>
              <tr valign="top"> 
                <td colspan="4" class="norm">&nbsp;</td>
              </tr>
              <tr valign="top"> 
                <td width="20" class="norm">&nbsp;</td>
                <td width="18" class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Bio-Informatics</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td width="457" class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Smart Mapping</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td width="457" class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Image Compression Software</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td width="457" class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Multimedia Health Educational Tools</td>
              </tr>
              <tr valign="top"> 
                <td colspan="3" class="norm" height="5"></td>
                <td class="norm" height="5"></td>
              </tr>
              <tr valign="top"> 
                <td class="norm">&nbsp;</td>
                <td class="norm"><img src="images/bullet.gif" width="10" height="10"></td>
                <td colspan="2" class="norm">Web Enabled Healthcare Conferencing 
                  Tools</td>
              </tr>
              <tr valign="top">
                <td class="norm">&nbsp;</td>
                <td class="norm">&nbsp;</td>
                <td colspan="2" class="norm"><div align="right"><a href="aboutus.asp#tp">Go 
                    to Top</a></div></td>
              </tr>
              <tr valign="top">
                <td class="norm">&nbsp;</td>
                <td class="norm">&nbsp;</td>
                <td colspan="2" class="norm">&nbsp;</td>
              </tr>
            </table></td>
        </tr>
      </table>
    </td>
    <td rowspan="2" valign="top"> 
      <table width="100" border="0" cellspacing="0" cellpadding="0">
        <tr>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
          <td>&nbsp;</td>
        </tr>
      </table>
    </td>
  </tr>
  <tr> 
    <td> 
      <form name="form1" action="Registration.asp?Lang=EN&VAL=" method="post" onSubmit="return checkForm();">
      </form>
    </td>
  </tr>
  <tr> 
    <td colspan="3" valign="top"> 
      
<script language="JavaScript">
<!--
function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_findObj(n, d) { //v3.0
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document); return x;
}

function MM_nbGroup(event, grpName) { //v3.0
  var i,img,nbArr,args=MM_nbGroup.arguments;
  if (event == "init" && args.length > 2) {
    if ((img = MM_findObj(args[2])) != null && !img.MM_init) {
      img.MM_init = true; img.MM_up = args[3]; img.MM_dn = img.src;
      if ((nbArr = document[grpName]) == null) nbArr = document[grpName] = new Array();
      nbArr[nbArr.length] = img;
      for (i=4; i < args.length-1; i+=2) if ((img = MM_findObj(args[i])) != null) {
        if (!img.MM_up) img.MM_up = img.src;
        img.src = img.MM_dn = args[i+1];
        nbArr[nbArr.length] = img;
    } }
  } else if (event == "over") {
    document.MM_nbOver = nbArr = new Array();
    for (i=1; i < args.length-1; i+=3) if ((img = MM_findObj(args[i])) != null) {
      if (!img.MM_up) img.MM_up = img.src;
      img.src = (img.MM_dn && args[i+2]) ? args[i+2] : args[i+1];
      nbArr[nbArr.length] = img;
    }
  } else if (event == "out" ) {
    for (i=0; i < document.MM_nbOver.length; i++) {
      img = document.MM_nbOver[i]; img.src = (img.MM_dn) ? img.MM_dn : img.MM_up; }
  } else if (event == "down") {
    if ((nbArr = document[grpName]) != null)
      for (i=0; i < nbArr.length; i++) { img=nbArr[i]; img.src = img.MM_up; img.MM_dn = 0; }
    document[grpName] = nbArr = new Array();
    for (i=2; i < args.length-1; i+=2) if ((img = MM_findObj(args[i])) != null) {
      if (!img.MM_up) img.MM_up = img.src;
      img.src = img.MM_dn = args[i+1];
      nbArr[nbArr.length] = img;
  } }
}
//-->
</script>

<body onLoad="MM_preloadImages('images/back-next_r2_c2_f3.gif','images/back-next_r2_c2_f2.gif','images/back-next_r2_c4_f3.gif','images/back-next_r2_c4_f2.gif')" topmargin="0" bgcolor="#FFFFFF">
<table border="0" width="779" bgcolor="#0000FF">
  <tr valign="top">
    <td height="1" align="center" > 
      <table border="0">
 <tr>
    <td colspan="10" align="center">
      <p><a href="#" onclick = "history.back()"><img name="back" src="images/back.gif" border="0"></a><a href="#Top"><img name="top" src="images/top.gif" border="0"></a><a href="#" onclick = "history.forward()"><img name="next" src="images/next.gif" border="0"></a> 
        <!--includes file="inc_backnext.asp"-->
      </p>
      </td>
  </tr>	
</table>


    </td>
  </tr>
  <tr valign="top"> 
    <td height="1" >&nbsp; </td>
  </tr>
  <tr valign="top"> 
    <td class="copyright"> <A href="copyright.asp" target="_blank"><font color="#ffffff">Our 
      Policy</font></A><font color="#ffffff">,</font> <A href="copyright.asp" target="_blank"><font color="#ffffff">Terms 
      and Conditions</font></A><font color="#ffffff"> and&nbsp;</font><A href="copyright.asp" target="_blank"><font color="#ffffff">&nbsp;Liability 
      Disclaimer</font></A> </td>
  </tr>
  <tr valign="top"> 
    <td class="copyright"><font color="#ffffff"> Copyright © www.globalhealthlinks.org&#153;</font></td>
  </tr>
</table>

    </td>
  </tr>
</table>
</body>
</html>
