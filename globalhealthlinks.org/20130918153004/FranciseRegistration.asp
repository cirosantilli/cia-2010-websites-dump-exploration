
<html>
<head>
<script language="JavaScript">
function checkForm()
{
 checkStr = document.forms[0].USR_ORGANIZATION.value;
	if (checkStr=="")
	{
		alert("Company/Organization Cannot be blank");
		document.forms[0].USR_ORGANIZATION.focus();
		return false;
	} 

/*checkStr = document.forms[0].USR_CITY.value;
	if (checkStr=="")
	{
		alert("City Cannot be blank");
		document.forms[0].USR_CITY.focus();
		return false;
	}
*/
checkStr = document.forms[0].USR_PASSWORD.value;
	if (checkStr=="")
	{
		alert("Password Cannot be blank");
		document.forms[0].USR_PASSWORD.focus();
		return false;
	} 

checkStr = document.forms[0].USR_PASSWORD1.value;
	if (checkStr=="")
	{
		alert("Confirm Password Cannot be blank");
		document.forms[0].USR_PASSWORD1.focus();
		return false;
	} 

checkStr1 = document.forms[0].USR_PASSWORD.value;
checkStr2 = document.forms[0].USR_PASSWORD1.value;
	if (checkStr1!==checkStr2)
	{
		alert("Please Enter Same value for both the Password fields ");
		document.forms[0].USR_PASSWORD.focus();
		return false;
	} 


 checkStr = document.forms[0].CON_CODE.value;
	if (checkStr=="")
	{
		alert("Please Select Country");
		document.forms[0].CON_CODE.focus();
		return false;
	} 


}

</script>
<title>Welcome</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
<link rel="stylesheet" href="includes/gblHLinks.css" type="text/css">
<link rel="stylesheet" href="includes/gblHLinks.css" type="text/css">
</head>

<body bgcolor="#FFFFFF" text="#000000">
<table width="775" border="0" cellspacing="0" cellpadding="0">
  <tr valign="top"> 
    <td colspan="3" height="150"> 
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
    <td width="150" rowspan="3" valign="top"> 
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
    <td>&nbsp;</td>
    <td width="150" rowspan="3"></td>
  </tr>
  <tr> 
    <td height="1066"> <form name="form1" action="FranciseRegistration.asp?Lang=EN&VAL=" method="post" onSubmit="return checkForm();">
        <table width="100%" border="0" cellspacing="0" cellpadding="0"  class="tab1">
          <tr> 
            <td colspan="5"   nowrap class="head1"> Franchise opportunities for 
              <span class="bold">www.globalhealthlinks.org&#153;</span> exist 
              in selected countries.</td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="bold">&nbsp;</td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="norm">These are on a case by case 
              basis. Fundamental prerequisites prior to consideration for a franchise 
              are:</td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="norm">&nbsp;</td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="norm"> <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" class="norm">1.</td>
                  <td class="norm">Your goals should be in keeping with the values 
                    in our mission statement.</td>
                </tr>
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" class="norm">&nbsp;</td>
                  <td class="norm">&nbsp;</td>
                </tr>
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" class="norm">2.</td>
                  <td class="norm">A minimum of 10% of your profit should be committed 
                    to a health charity of your choice within </td>
                </tr>
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" align="top" class="norm">&nbsp;</td>
                  <td class="norm">your country. This will be audited at regular 
                    intervals during the franchise period.</td>
                </tr>
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" class="norm">&nbsp;</td>
                  <td class="norm">&nbsp;</td>
                </tr>
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" class="norm">3.</td>
                  <td class="norm">A commitment to Healthcare excellence with 
                    maintenance of stringent quality standards.</td>
                </tr>
                <tr> 
                  <td width="15" class="norm">&nbsp;</td>
                  <td width="15" class="norm">&nbsp;</td>
                  <td class="norm">&nbsp;</td>
                </tr>
              </table></td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="norm">&nbsp;</td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="norm">For preliminary consideration 
              , please forward below your Company Details</td>
          </tr>
          <tr> 
            <td colspan="5"   nowrap class="norm">&nbsp;</td>
          </tr>
          <tr> 
            <td colspan="5"><font color="#000000" size="1">&nbsp;</font><span class="alert"><font color="#FF0000" size="1">* 
              </font><font size="1"> required fields</font></span></td>
          </tr>
          <tr> 
            <td colspan="5"><font color="#ff0000"> </font></td>
          </tr>
          <tr> 
            <td width="1" >&nbsp;</td>
            <td colspan="3" > <table width="100%" border="0" cellspacing=" " cellpadding=" ">
                <tr> 
                  <td colspan="3" class="head3">Company/Organization Details</td>
                </tr>
                <tr> 
                  <td width="100" class="normright">&nbsp;</td>
                  <td width="9">&nbsp;</td>
                  <td width="464">&nbsp;</td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Name of 
                      the Institution/Company</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_ORGANIZATION" size="50" value=""> 
                    <span class="alert"><font color="#FF0000" size="1">*</font></span> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Postal 
                      No</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_ADDNO" size="35" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Street</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_STREET" size="35" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">City</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_CITY" size="35" value=""> 
                    <font color="#FF0000" class="text">&nbsp; </font> </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">State</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_STATE" size="35" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Zip Code</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_ZIP" size="35" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Country</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"><font color="#FF0000" face="Verdana" size="1"> 
                    <select name="CON_CODE" size="1">
                      
                      <option value="ARE" >">
                      </option>
                      
                      <option value="ARG" >">
                      </option>
                      
                      <option value="AUS" >">
                      </option>
                      
                      <option value="AUT" >">
                      </option>
                      
                      <option value="BED" >">
                      </option>
                      
                      <option value="BEL" >">
                      </option>
                      
                      <option value="BHR" >">
                      </option>
                      
                      <option value="BRA" >">
                      </option>
                      
                      <option value="CAN" >">
                      </option>
                      
                      <option value="CHA" >">
                      </option>
                      
                      <option value="CHE" >">
                      </option>
                      
                      <option value="CHL" >">
                      </option>
                      
                      <option value="CYP" >">
                      </option>
                      
                      <option value="CZE" >">
                      </option>
                      
                      <option value="DEU" >">
                      </option>
                      
                      <option value="DNK" >">
                      </option>
                      
                      <option value="ECU" >">
                      </option>
                      
                      <option value="EGY" >">
                      </option>
                      
                      <option value="ESP" >">
                      </option>
                      
                      <option value="FIN" >">
                      </option>
                      
                      <option value="FRN" >">
                      </option>
                      
                      <option value="GBR" >">
                      </option>
                      
                      <option value="GRC" >">
                      </option>
                      
                      <option value="HKG" >">
                      </option>
                      
                      <option value="IDN" >">
                      </option>
                      
                      <option value="IND" >">
                      </option>
                      
                      <option value="IRL" >">
                      </option>
                      
                      <option value="IRN" >">
                      </option>
                      
                      <option value="IRQ" >">
                      </option>
                      
                      <option value="ISR" >">
                      </option>
                      
                      <option value="ITA" >">
                      </option>
                      
                      <option value="JOR" >">
                      </option>
                      
                      <option value="JPM" >">
                      </option>
                      
                      <option value="KEN" >">
                      </option>
                      
                      <option value="KKK" >">
                      </option>
                      
                      <option value="KOR" >">
                      </option>
                      
                      <option value="KWT" >">
                      </option>
                      
                      <option value="LBN" >">
                      </option>
                      
                      <option value="MDV" >">
                      </option>
                      
                      <option value="MEX" >">
                      </option>
                      
                      <option value="MYS" >">
                      </option>
                      
                      <option value="NLD" >">
                      </option>
                      
                      <option value="NOR" >">
                      </option>
                      
                      <option value="NPL" >">
                      </option>
                      
                      <option value="NZL" >">
                      </option>
                      
                      <option value="OMN" >">
                      </option>
                      
                      <option value="OTH" >">
                      </option>
                      
                      <option value="PAK" >">
                      </option>
                      
                      <option value="PHL" >">
                      </option>
                      
                      <option value="POL" >">
                      </option>
                      
                      <option value="PRT" >">
                      </option>
                      
                      <option value="RUS" >">
                      </option>
                      
                      <option value="SAU" >">
                      </option>
                      
                      <option value="SGP" >">
                      </option>
                      
                      <option value="SWE" >">
                      </option>
                      
                      <option value="THA" >">
                      </option>
                      
                      <option value="TUR" >">
                      </option>
                      
                      <option value="USA" >">
                      </option>
                      
                      <option value="VEN" >">
                      </option>
                      
                      <option value="VNM" >">
                      </option>
                      
                      <option value="ZAF" >">
                      </option>
                      
                      <option value="ZWE" >">
                      </option>
                      
                      <option value="" selected>Select a Country</option>
                    </select>
                    </font><span class="alert"><font color="#FF0000" size="1">*</font></span></td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Telephone</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_PHONE" size="50" maxlength="100" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Fax</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_FAX" size="50" maxlength="100" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right">Email</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_EMAIL" size="50" maxlength="100" value=""> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" class="normright"> <div align="right"> web site</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="464"> <input type="text" name="USR_URL" size="50" maxlength="100" value="http://www."> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" colspan="3">&nbsp;</td>
                </tr>
              </table></td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3"> <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr> 
                  <td width="100" nowrap class="norm"> <div align="right">Password</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="380"> <input type="password" name="USR_PASSWORD" size="18" maxlength="18" value=""> 
                    <span class="alert"><font color="#FF0000" size="1">*</font></span> 
                  </td>
                </tr>
                <tr> 
                  <td width="100" nowrap class="norm"> <div align="right">Confirm 
                      Password</div></td>
                  <td width="9">&nbsp;</td>
                  <td width="380"> <input type="password" name="USR_PASSWORD1" size="18" maxlength="18" value=""> 
                    <font color="#FF0000" class="text"><span class="alert"><font color="#FF0000" size="1">*</font></span></font> 
                  </td>
                </tr>
                <tr> 
                  <td width="100"> <div align="right"></div></td>
                  <td width="9">&nbsp;</td>
                  <td width="380">&nbsp;</td>
                </tr>
              </table></td>
            <td rowspan="4">&nbsp;</td>
          </tr>
          <tr> 
            <td height="103" width="1">&nbsp;</td>
            <td height="103" colspan="3"> <table width="100%" border="0" cellspacing="0" cellpadding="0"  >
                <tr> 
                  <td colspan="4" class="head3">Briefly outline your track record 
                    in :</td>
                </tr>
                <tr> 
                  <td width="100" class="norm" nowrap> <div align="right">Clinical 
                      Governance</div></td>
                  <td width="9" class="norm" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2"> <input type="text" name="CLINICAL" size="35"> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap> <div align="right">Employees</div></td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2"> <input type="text" name="EMPLOYEES" size="35"> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap> <div align="right">Healthcare 
                      Charity</div></td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2"> <input type="text" name="CHARITY" size="35"> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap> <div align="right">Research 
                      and Development</div></td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2"> <input type="text" name="R_D" size="35"> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap>&nbsp;</td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2">&nbsp;</td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap> <div align="right">Your 
                      Country</div></td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2"> <input type="text" name="COUNTRY"> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap>&nbsp;</td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2">&nbsp;</td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap rowspan="2"> <div align="right">Membership 
                      of </div></td>
                  <td class="norm" width="9" nowrap rowspan="2">&nbsp;</td>
                  <td class="norm" width="148">National Chambers/</td>
                  <td class="norm" width="268" rowspan="2"> <input type="text" name="MEMBERSHIP"> 
                  </td>
                </tr>
                <tr> 
                  <td class="norm" width="148">Health Organization</td>
                </tr>
                <tr> 
                  <td class="norm" width="100" nowrap>&nbsp;</td>
                  <td class="norm" width="9" nowrap>&nbsp;</td>
                  <td class="norm" colspan="2">&nbsp;</td>
                </tr>
              </table></td>
          </tr>
          <tr> 
            <td height="16" width="1">&nbsp;</td>
            <td height="16" colspan="3">&nbsp; </td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td class="head3" colspan="3">Your company profile in brief:</td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td width="109" colspan="2">&nbsp; </td>
            <td colspan="2"> <textarea name="PROFILE" style="width:250"></textarea> 
            </td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3">&nbsp;</td>
            <td rowspan="10">&nbsp;</td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3" class="head3">References</td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td width="109">&nbsp;</td>
            <td>&nbsp;</td>
            <td> <textarea name="REFERENCE" style="width:250"></textarea> 
            </td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3">&nbsp;</td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3">&nbsp;</td>
          </tr>
          <tr> 
            <td height="16" width="1">&nbsp;</td>
            <td height="16" colspan="3" class="head3">Any other relevant information 
              to support your application.</td>
          </tr>
          <tr> 
            <td height="16" width="1">&nbsp;</td>
            <td height="16" width="100" colspan="2">&nbsp; </td>
            <td height="16"> <textarea name="OTHERINFO"   style="width:250"></textarea> 
            </td>
          </tr>
          <tr> 
            <td height="16" width="1">&nbsp;</td>
            <td height="16" colspan="3">&nbsp;</td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3"> <div align="center"> 
                <input type="submit" name="Submit" value="Submit">
                <input type="reset" name="Submit2" value="Reset">
              </div></td>
          </tr>
          <tr> 
            <td width="1">&nbsp;</td>
            <td colspan="3">&nbsp;</td>
          </tr>
        </table>
      </form></td>
  </tr>
  <tr> 
    <td>&nbsp; </td>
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
  <tr> 
    <td colspan="3" valign="top">&nbsp;</td>
  </tr>
</table>
</body>
</html>
