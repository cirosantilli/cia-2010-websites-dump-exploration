
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<HTML>
<HEAD>
<meta name="keywords" content="software, consignment, resale, thrift, retail, consignment, resale, thrift, retail, consign, liberty systems, liberty, liberty 2002, liberty for windows, boutique, consign pro, visual horizons, second-hand, point of sale, consignment shop store, business, consignors, customers, vendors, auction management, trading assistants">

<meta name="description" content="Resaleworld develops specialized consignment software for consignment, resale and thrift stores. Take a tour of our slide show and demo! Our Liberty 2002 software combines ease of use, flexibility and power with an intuitive, ultra reliable design.">

<META HTTP-EQUIV="Pragma" CONTENT="no-cache">

<title>Consignment Software for thrift, resale and eBay sellers</title>

<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=iso-8859-1">
<link href="style.css" rel="stylesheet" type="text/css">
<link rel="shortcut icon" href="favicon.ico" >
<script language="JavaScript">
// Courtesy of SimplytheBest.net - http://simplythebest.net/scripts/
var winheight=100
var winwidth=150
var pop=null
step=1;
function popswindows(url,name,width,height)
{
if (!document.all)
 {
  if (!document.layers)
   {
    paramstp="height="+height+",width="+width+",top=10"+
    ",left=10,scrollbars=no,location=no"+
    ",directories=no,status=no,menubar=no,toolbar=no,resizable=no"
    pop=window.open(url,name,paramstp);
    if (pop.focus){pop.focus();}
    return;
    }
   else
   {
    LeftPosition=(screen.width)?(screen.width-width)/2:100;
    TopPosition=(screen.height)?(screen.height-height)/2:100;
    paramstp="height="+height+",width="+width+",top="+TopPosition+
    ",left="+LeftPosition+",scrollbars=no,location=no"+
    ",directories=no,status=no,menubar=no,toolbar=no,resizable=no"
    pop=window.open(url,name,paramstp);
    loadpos=height/2-40
        if(pop.focus){pop.focus();}
    return;
   }
 }
   LeftPosition=(screen.width)?(screen.width-width)/2:100;
  TopPosition=(screen.height)?(screen.height-height)/2:100;
  paramstp="height="+winheight+",width="+winwidth+",top="+TopPosition+
  ",left="+LeftPosition+",scrollbars=no,location=no"+
  ",directories=no,status=no,menubar=no,toolbar=no,resizable=no"
  pop=window.open(url,name,paramstp);
 x = y = step
var z = 1

while (z < 200) {
pop.resizeBy (x, y)
z++;
}
 if(pop.focus){pop.focus();}
}
</script>



<script type="text/JavaScript">
<!--
function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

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

function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}
}

function MM_bgImg() {
//alert("nanda");
document.getElementById('Con').src='images/consig_dow.gif';
}

function checkValid(f){
	if(f.searchphrase.value=="" || f.searchphrase.value=="Search"){
		alert("Please Enter Search Phrase");
		f.searchphrase.focus();
		return false;
	}
}

//-->
</script>
<script>
var xmlHttp
function MM_bgImg()
{
xmlHttp=GetXmlHttpObject()
if (xmlHttp==null)
 {
 alert ("Browser does not support HTTP Request")
 return
 }
var url="display.php";
url=url+"?q="+str;
url=url+"&divid="+divid;
xmlHttp.onreadystatechange=stateChanged;
xmlHttp.open("GET",url,true);
xmlHttp.send(null);
}

function stateChanged()
{
if (xmlHttp.readyState==4 || xmlHttp.readyState=="complete")
 {
	var xmlstring = xmlHttp.responseText;
	// convert the string to an XML object
	//var xmlobject = (new DOMParser()).parseFromString(xmlstring, "text/xml");
	try //Internet Explorer
  		{
			  xmlobject=new ActiveXObject("Microsoft.XMLDOM");
			  xmlobject.async="false";
			  xmlobject.loadXML(xmlstring);
		}
	catch(e)
		{
			  try //Firefox, Mozilla, Opera, etc.
				  {
					  var xmlobject = (new DOMParser()).parseFromString(xmlstring, "text/xml");
				  }
			  catch(e)
				  {
					  //alert(e.message);
					  return;
				  }
		}

	var count=xmlobject.getElementsByTagName("count")[0].childNodes[0].nodeValue;
	var divid=xmlobject.getElementsByTagName("divid")[0].childNodes[0].nodeValue;
	document.getElementById(divid).innerHTML="";
	//alert(count);
	if (count>0)
		{
			for (var x = 0; x <= count-1; x++)
			{
				var pid = xmlobject.getElementsByTagName("pid")[x].childNodes[0].nodeValue;
				document.getElementById(divid).innerHTML += "<img src='images/arrows2.jpg' height='8' width='7'/>&nbsp;&nbsp;<a href=products.php?pid="+pid+" class='nav2'>" + xmlobject.getElementsByTagName("Productname")[x].childNodes[0].nodeValue + "</a><br>";
			}
		}
 }
}

function GetXmlHttpObject()
{
var xmlHttp=null;
try
 {
 // Firefox, Opera 8.0+, Safari
 xmlHttp=new XMLHttpRequest();
 }
catch (e)
 {
 //Internet Explorer
 try
  {
  xmlHttp=new ActiveXObject("Msxml2.XMLHTTP");
  }
 catch (e)
  {
  xmlHttp=new ActiveXObject("Microsoft.XMLHTTP");
  }
 }
return xmlHttp;
}</script>


</HEAD>
<BODY BGCOLOR=#FFFFFF LEFTMARGIN=0 TOPMARGIN=0 MARGINWIDTH=0 MARGINHEIGHT=0 onLoad="MM_preloadImages('images/H.gif','images/D.gif','images/P.gif','images/C.gif','images/S.gif','images/ST_1.gif');">

<div style="position: relative; width: 1000px; margin: auto;"><div id="videoContainer" style="position: absolute;"></div></div>

<table width="100%" border="0" cellspacing="0" cellpadding="0">
  <tr>
    <td><table width="1000" border="0" align="center" cellpadding="0" cellspacing="0" class="border">
      <tr>
        <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tr>
                <td width="36%"><img src="images/header_01.gif" width="364" height="121"></td>
                <td width="25%"><img src="images/header_02.gif" width="319" height="121"></td>
				<td width="39%"><img src="images/header_03.gif" width="317" height="121"></td>
              </tr>
            </table></td>
          </tr>
          <tr>
            <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tr>
                <td width="40" valign="top"><table width="40" height="540" border="0" cellpadding="0" cellspacing="0">
                  <tr>
                    <td width="40" height="500" valign="top" background="images/left.gif">&nbsp;</td>
                  </tr>
                </table></td>
                <td width="934" valign="top"><table width="100%" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td valign="middle" bgcolor="#B5D4E9">
					<table width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td><img src="images/up.gif" width="934" height="13"></td>
                      </tr>
                      <tr>
                        <td height="500" valign="top" background="images/back.gif"><table width="100%" border="0" cellspacing="0" cellpadding="0">
                          <tr>
                            <td><table width="100%" border="0" cellspacing="0" cellpadding="0">
                              <tr>
                                <td style="padding-left:12px; padding-right:12px"><link href="style.css" rel="stylesheet" type="text/css" />
<script type="text/JavaScript">
<!--
function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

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

function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}
}
//-->
</script>
<body onLoad="MM_preloadImages('images/v.gif')">
	<table width="100%" border="0" cellspacing="0" cellpadding="0">
	  <tr>
		
		<td width="97" height="31" align="left" background="images/manu_back.gif"><a href="index.php" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image13','','images/H.gif',1)"><img src="images/H1.gif" name="Image13" width="97" height="31" border="0"></a></td>
	   
		<td width="91" align="left" background="images/manu_back.gif"><a href="products.php?group=11" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image14','','images/D.gif',1)"><img src="images/D1.gif" name="Image14" width="91" height="31" border="0"></a></td>
		<td width="94" align="left" background="images/manu_back.gif"><a href="products.php?group=12" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image15','','images/P.gif',1)"><img src="images/P1.gif" name="Image15" width="94" height="31" border="0"></a></td>
		<td width="104" align="left" background="images/manu_back.gif"><a href="products.php?group=13" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image16','','images/C.gif',1)"><img src="images/C1.gif" name="Image16" width="104" height="31" border="0"></a></td>
		<!--<td width="104" align="left" background="images/manu_back.gif"><a href="products.php?group=13" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image16','','images/C.gif',1)"><img src="images/C1.gif" name="Image16" width="104" height="31" border="0" usemap="#Image16Map"></a></td>-->
		<td width="101" align="left" background="images/manu_back.gif"><a href="products.php?group=9" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image17','','images/S.gif',1)"><img src="images/S1.gif" name="Image17" width="101" height="31" border="0"></a></td>
		<td width="90" align="left" background="images/manu_back.gif"><a href="http://www.resaleworld.com/store" target="_blank" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image12','','images/ST_1.gif',1)"><img src="images/ST.gif" name="Image12" width="89" height="31" border="0"></a><a href="#" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image18','','images/ST_1.gif',1)"></a></td>
		
		<td width="128" align="left" valign="top" background="images/manu_back.gif"><!--<input name="textfield" type="text" class="search" value="Search" size="20">-->
	    <a href="products.php?group=15" onMouseOut="MM_swapImgRestore()" onMouseOver="MM_swapImage('Image8','','images/v.gif',1)"><img src="images/v1.gif" name="Image8" width="94" height="31" border="0" id="Image8" /></a></td>
		<td width="32" align="right" background="images/manu_back.gif">&nbsp;</td>
		<td width="238" align="right" background="images/manu_back.gif"><table width="100%" border="0" cellspacing="0" cellpadding="0">
          <tr>
            <td align="right" valign="middle" class="White2"></td>
			 <td align="right" valign="middle">
             
             <!-- BEGIN PHP Live! code, (c) OSI Codes Inc. -->
<script language="JavaScript" src="/chat/js/status_image.php?base_url=/chat&l=admin&x=1&deptid=0&"><a href="http://www.resaleworld.com">Chat with us..</a></script>
<!-- END PHP Live! code : (c) OSI Codes Inc. -->
      	
        </td>
          </tr>
        </table></td>
	  </tr>
	</table>
                                  <map name="Image16Map">
                                    <area shape="poly" coords="13,17" href="#">
                                  </map>                                  </td>
                              </tr>
                              <tr>
                                <td align="center" valign="top" style="padding-top:15px;">


								<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0" width="912" height="306">
                                  <param name="movie" value="images/home_mid21_new3.swf">
                                  <param name="quality" value="high">
								  <param name="wmode" value="transparent"
                                  <embed src="images/home_mid21_new3.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash"
								  wmode="transparent" width="912" height="306"></embed>
                                </object>




								</td>
                              </tr>
                            </table></td>
                          </tr>
                          <tr>
                            <td style="padding-left:12px; padding-top:16px;"><table width="920"  border="0" align="center" cellpadding="0" cellspacing="0">
                              <tr>
                                <td width="290" align="left"><img src="images/bar1.gif" width="290" height="29" /></td>
                                <td width="300" align="center" style="padding-left:18px;"><a href="products.php?group=1&subID=89"><img src="images/bar2.gif" width="290" height="29" border="0" /></a></td>
                                <td width="330" align="left" style="padding-left:18px; padding-right:12px;">
                                <a href="products.php?group=13&subID=155">
                                <img src="images/bar3.gif" width="290" height="29"  border="0"/>
                                </a>
                                </td>
                              </tr>
                              <tr>
                                <td width="290" height="112" align="left" valign="top" bgcolor="#F0FAFF">

								<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0" width="290" height="120">
                                  <param name="movie" value="images/home2.swf">
                                  <param name="quality" value="high">
								  <param name="wmode" value="transparent"

								  <embed src="images/home2.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash"
								wmode="transparent"
								  width="290" height="120"></embed>
                                </object>



								</td>
                                <td width="300" align="center" valign="top" style="padding-left:18px;">
								<table width="290" border="0" cellspacing="0" cellpadding="0">
                                    <tr>
                                      <td height="122" valign="top" background="images/botline.gif" style="padding-top:4px;">



                                      

<table width="100%" border="0" cellpadding="3" cellspacing="2" >
  <tr>
    <td><div align="left" class="style1" style="padding:2 px; margin:2 px;">"I couldn't be happier with our new computer system that Resaleworld installed this week."    </div></td>
  </tr>
  <tr>
    <td  align="center" valign="top"><div align="right" class="style1 style9 style10" style="padding:5 px; margin:5 px;">
        <i>Kitty Boyce</i>
        <br />
        The Kids Closet    </div></td>
  </tr>
</table>



                                      </td>
                                    </tr>
                                </table></td>
                                <td width="330" align="left" valign="top" style="padding-left:18px; padding-right:12px;">

								<table width="290" border="0" cellspacing="0" cellpadding="0">
                                    <tr>
                                      <td height="122" valign="top" background="images/botline.gif" style="padding-left:4px;">

									  <marquee direction="up" scrollamount="3" height="120" onMouseOver="this.setAttribute('scrollamount', 0, 0);" onMouseOut="this.setAttribute('scrollamount', 3, 0);">
                                        <table width="95%" height="200" border="0" cellspacing="0" cellpadding="2">
                                                                                    <tr>
                                            <td height="20" align="left" class="news">12/15/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											iHeartResale now open for Business                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">11/15/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											reCommerce Plugin for Facebook Now Available                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">10/01/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											New Priority Support Begins                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">08/23/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											reCommerce Pay Delay feature is now available                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">08/19/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											New "Consignor Login" iPhone App now available in the Apple App store                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">06/21/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Consignor Login now Android friendly...                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">05/15/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Resaleworld Adds Mercury Payment Systems                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">05/01/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											PCI Compliancy                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">04/15/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											L4C Training in West Palm Beach                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">03/08/2010<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Quick Books 2010 Compatible                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">09/24/2009<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Windows 7 is coming!  Are you ready?  Resaleworld is!                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">08/25/2009<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											X-Charge Customers - Important Information!!!                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">04/23/2009<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											USB FLash Drives + Easy-Backup Software Released!                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">03/05/2008<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											New Word Processor for Liberty                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">02/06/2008<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											myResaleworld Customer Portal launches                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">07/23/2007<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Version 3.0c Released!                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">06/23/2007<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Resaleworld at San Antonio Narts Conference                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">06/13/2007<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Resaleworld at eBay Live!                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">04/17/2007<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											reCommerce released                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">03/21/2007<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Remote Support Announced                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">10/06/2006<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											Emergency Support Available                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                    <tr>
                                            <td height="20" align="left" class="news">07/20/2006<br/>                                            </td>
                                          </tr>
                                          <tr>
                                            <td height="20" align="left" class="style1">
                                            <a href="products.php?group=13&subID=155" class="kk2">
											FedEx integration complete                                             </a></td>
                                          </tr>
                                          <tr>
                                            <td>&nbsp;</td>
                                          </tr>
                                                                                  </table>
                                      </marquee></td>
                                    </tr>
                                </table></td>
                              </tr>
                            </table></td>
                          </tr>
                        </table></td>
                      </tr>
                    </table></td>
                  </tr>

                </table></td>
                <td width="40" align="right" valign="top"><table width="40" border="0" cellspacing="0" cellpadding="0">
                  <tr>
                    <td width="90" height="540" background="images/right.gif">&nbsp;</td>
                  </tr>
                </table></td>
              </tr>
            </table></td>
          </tr>
          <tr>
            <td>

			
			<table width="100%" border="0" cellspacing="0" cellpadding="0">
              <tr>
                    <td height="46" align="center" valign="middle" background="images/bottom_back.gif" class="white">
					<a href="products.php?group=1&subID=89" class="kk1">Testimonials</a> 
                    | 
                    <a href="products.php?group=13" class="kk1">Contact Us</a> 
                    | 
                    <a href="http://forums.resaleworld.com/" target="_blank" class="kk1">Message Board</a>
                    | 
                    <a href="products.php?group=13&subID=155" class="kk1">News</a>
                    
                    
                    | <a href="http://my.resaleworld.com" class="kk1" target="_blank">myResaleWorld</a></td>
              </tr>
              <tr>
                 <td height="20
					" align="center" valign="middle" class="white"><span class="style2">Copyright 2006 - 2011  Resaleworld.com, Inc. All rights reserved.</span></td>
              </tr>
            </table>
			
			</td>
          </tr>

        </table></td>
      </tr>
    </table></td>
  </tr>
</table>

<map name="Image16Map"><area shape="poly" coords="13,20" href="#"></map>

<script src="http://www.ispeakvideo.com/scripts/iSpeakVideo.js" type="text/javascript" language="javascript" ></script>
<script language="javascript" type="text/javascript">

var video;

function init() {
	video = new iSpeakVideo();
	video.src = "/swf/vids/resaleword_main_v7.swf";
	video.height = 320;
	video.width = 275;
	video.positionFrom = "fromTop";
	video.Location.X = 310;
	video.Location.Y = 164;
	video.anchorMode = "absolute";

	video.DoNotShowDays=1;
    video.PauseIfShown=1;
	video.ReferenceID= "videoContainer";
	video.Intialize();


s}

function hideWhenFinished() {
	video.HideWhenFinished();
}

init();

</script>
</BODY>
</HTML>
