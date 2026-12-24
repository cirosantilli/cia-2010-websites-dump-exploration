
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:(null)1="http://www.w3.org/TR/REC-html40">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>Chat & Date World - Main Menu</title>
<script src="scripts/AC_RunActiveContent.js" type="text/javascript"></script>


<SCRIPT LANGUAGE="JavaScript">
         
         var osd = "   "
         osd +="Welcome to the website of Chat and Date World,     ";
         osd +="© Copyright 2008.";
         osd +="          ";
         var timer;
         var msg = "";
         function scrollMaster () {
         msg = customDateSpring(new Date())
         clearTimeout(timer)
         msg += " " + showtime() + " " + osd
         for (var i= 0; i < 100; i++){
         msg = " " + msg;
         }
         scrollMe()
         }
         function scrollMe(){
         window.status = msg;
         msg = msg.substring(1, msg.length) + msg.substring(0,1);
         timer = setTimeout("scrollMe()", 100);
         }
         function showtime (){
         var now = new Date();
         var hours= now.getHours();
         var minutes= now.getMinutes();
         var seconds= now.getSeconds();
         var months= now.getMonth();
         var dates= now.getDate();
         var years= now.getYear();
         var timeValue = ""
         timeValue += ((months >9) ? "" : " ")
         timeValue += ((dates >9) ? "" : " ")
         timeValue = ( months +1)
         timeValue +="/"+ dates
         timeValue +="/"+  years
         var ap="A.M."
         if (hours == 12) {
         ap = "P.M."
         }
         if (hours == 0) {
         hours = 12
         }
         if(hours >= 13){
         hours -= 12;
         ap="P.M."
         }
         var timeValue2 = " " + hours
         timeValue2 += ((minutes < 10) ? ":0":":") + minutes + " " + ap
         return timeValue2;
         }
         function MakeArray(n) {
         this.length = n
         return this
         }
         monthNames = new MakeArray(12)
         monthNames[1] = "January"
         monthNames[2] = "February"
         monthNames[3] = "March"
         monthNames[4] = "April"
         monthNames[5] = "May"
         monthNames[6] = "June"
         monthNames[7] = "July"
         monthNames[8] = "August"
         monthNames[9] = "September"
         monthNames[10] = "Oktober"
         monthNames[11] = "November"
         monthNames[12] = "December"
         daysNames = new MakeArray(7)
         daysNames[1] = "Sunday"
         daysNames[2] = "Monday"
         daysNames[3] = "Tuesday"
         daysNames[4] = "Wednesday"
         daysNames[5] = "Thursday"
         daysNames[6] = "Friday"
         daysNames[7] = "Saturday"
         function customDateSpring(oneDate) {
         var theDay = daysNames[oneDate.getDay() +1]
         var theDate =oneDate.getDate()
         var theMonth = monthNames[oneDate.getMonth() +1]
         var dayth="th"
         if ((theDate == 1) || (theDate == 21) || (theDate == 31)) {
         dayth="st";
         }
         if ((theDate == 2) || (theDate ==22)) {
         dayth="nd";
         }
         if ((theDate== 3) || (theDate  == 23)) {
         dayth="rd";
         }
         return theDay + ", " + theDate + dayth + " " + theMonth + ","
         }
         scrollMaster();
         
</SCRIPT>


<script type="text/javascript">
var dayarray=new Array("sunday","monday","tuesday","wednesday","thursday","friday","saturday")
var montharray=new Array("january","february","march","april","may","june","july","august","september","october","november","december")

function getcurrentdate(){
var mydate=new Date()
var year=mydate.getYear()
if (year < 1000)
year+=1900
var day=mydate.getDay()
var month=mydate.getMonth()
var daym=mydate.getDate()
if (daym<10)
daym="0"+daym
var hours=mydate.getHours()
var minutes=mydate.getMinutes()
var seconds=mydate.getSeconds()
var dn="am"
if (hours>=12)
dn="pm"
if (hours>12){
hours=hours-12
}
if (hours==0)
hours=12
if (minutes<=9)
minutes="0"+minutes
if (seconds<=9)
seconds="0"+seconds

var cdate="<big><font color='ffffff' size='2' face='tahoma'>"+dayarray[day]+", "+montharray[month]+" "+daym+", "+year+" "+hours+":"+minutes+":"+seconds+" "+dn
+"</font></big>"
if (document.all)
document.all.clock.innerHTML=cdate
else
document.write(cdate)
}
if (!document.all)
getthedate()
function showdate(){
if (document.all)
setInterval("getcurrentdate()",1000)
}
</script>



<SCRIPT type=text/javascript>
<!--

function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}

function MM_showHideLayers() { //v6.0
  var i,p,v,obj,args=MM_showHideLayers.arguments;
  for (i=0; i<(args.length-2); i+=3) if ((obj=MM_findObj(args[i]))!=null) { v=args[i+2];
    if (obj.style) { obj=obj.style; v=(v=='show')?'visible':(v=='hide')?'hidden':v; }
    obj.visibility=v; }
}

function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}
}


//-->
</SCRIPT>

<SCRIPT LANGUAGE="JavaScript1.2">
<!--


var ns=(document.layers);
var ie=(document.all);
var w3=(document.getElementById && self.innerWidth && (window.pageXOffset>-1));
//my way of making sure the browser will have what I need

var allDivs      = new Array(10);
var documentWidth,documentHeight;

function initAll(){
	if(!ns && !ie && !w3)	return;

	for(dNum=0; dNum<10; ++dNum){
		if(ie)		allDivs[dNum]=eval('document.all.sDiv'+dNum+'.style');
		else if(ns)	allDivs[dNum]=eval('document.layers["sDiv'+dNum+'"]');
		else if(w3)	allDivs[dNum]=eval('document.getElementById("sDiv'+dNum+'").style');
		moveTo(dNum,0,0);
	}		
}

function moveTo(i,tempx,tempy){
	if (ie){
		documentWidth  =document.body.offsetWidth+document.body.scrollLeft-20;
		randomy=Math.floor(Math.random()*document.body.offsetHeight)+document.body.scrollTop-20;
	}
	else if (ns){
		documentWidth=window.innerWidth+window.pageXOffset-20;
		randomy=Math.floor(Math.random()*window.innerHeight)+window.pageYOffset-20;
	}
	else if (w3){
		documentWidth=self.innerWidth+window.pageXOffset-20;
		randomy=Math.floor(Math.random()*self.innerHeight)+window.pageYOffset-20;
	}

	if(tempx>-50){
		tempx-=45;
		allDivs[i].left=tempx;
		allDivs[i].top =tempy;
		setTimeout("moveTo("+i+","+tempx+","+tempy+")",40)
	}
	else
		setTimeout("moveTo("+i+",documentWidth-10,randomy)",2000/i+40);
}

//End-->
</script>

<SCRIPT TYPE="text/javascript" LANGUAGE="javascript">
<!--
function waitPreloadPage() { //DOM
if (document.getElementById){
document.getElementById('apDiv1').style.visibility='hidden';
}else{
if (document.layers){ //NS4
document.prepage.visibility = 'hidden';
}
else { //IE4
document.all.prepage.style.visibility = 'hidden';
}
}
}
// -->
</SCRIPT><link href="scripts/allroundlayout.css" rel="stylesheet" type="text/css" />


</head>

<body onLoad="initAll();waitPreloadPage();showdate();MM_preloadImages('main buttons/a3.png','main buttons/b2.png','main buttons/a2.png','main buttons/b3.png','main buttons/c2.png','main buttons/c3.png','main buttons/h3.png','main buttons/i2.png','main buttons/h2.png','main buttons/i3.png','main buttons/j2.png','main buttons/j3.png','main buttons/d2.png','main buttons/d3.png','main buttons/e2.png','main buttons/e3.png','main buttons/f2.png','main buttons/f3.png','main buttons/g2.png','main buttons/g3.png')" oncontextmenu="return false" onselectstart="return false">

<div id="dhtmltooltip"></div>
<script type="text/javascript">
// Toottip

var offsetxpoint=-60 //Customize x offset of tooltip
var offsetypoint=20 //Customize y offset of tooltip
var ie=document.all
var ns6=document.getElementById && !document.all
var enabletip=false
if (ie||ns6)
var tipobj=document.all? document.all["dhtmltooltip"] : document.getElementById? document.getElementById("dhtmltooltip") : ""

function ietruebody(){
return (document.compatMode && document.compatMode!="BackCompat")? document.documentElement : document.body
}

function ddrivetip(thetext, thecolor, thewidth){
if (ns6||ie){
if (typeof thewidth!="undefined") tipobj.style.width=thewidth+"px"
if (typeof thecolor!="undefined" && thecolor!="") tipobj.style.backgroundColor=thecolor
tipobj.innerHTML=thetext
enabletip=true
return false
}
}

function positiontip(e){
if (enabletip){
var curX=(ns6)?e.pageX : event.clientX+ietruebody().scrollLeft;
var curY=(ns6)?e.pageY : event.clientY+ietruebody().scrollTop;
//Find out how close the mouse is to the corner of the window
var rightedge=ie&&!window.opera? ietruebody().clientWidth-event.clientX-offsetxpoint : window.innerWidth-e.clientX-offsetxpoint-20
var bottomedge=ie&&!window.opera? ietruebody().clientHeight-event.clientY-offsetypoint : window.innerHeight-e.clientY-offsetypoint-20

var leftedge=(offsetxpoint<0)? offsetxpoint*(-1) : -1000

//if the horizontal distance isn't enough to accomodate the width of the context menu
if (rightedge<tipobj.offsetWidth)
//move the horizontal position of the menu to the left by it's width
tipobj.style.left=ie? ietruebody().scrollLeft+event.clientX-tipobj.offsetWidth+"px" : window.pageXOffset+e.clientX-tipobj.offsetWidth+"px"
else if (curX<leftedge)
tipobj.style.left="5px"
else
//position the horizontal position of the menu where the mouse is positioned
tipobj.style.left=curX+offsetxpoint+"px"

//same concept with the vertical position
if (bottomedge<tipobj.offsetHeight)
tipobj.style.top=ie? ietruebody().scrollTop+event.clientY-tipobj.offsetHeight-offsetypoint+"px" : window.pageYOffset+e.clientY-tipobj.offsetHeight-offsetypoint+"px"
else
tipobj.style.top=curY+offsetypoint+"px"
tipobj.style.visibility="visible"
}
}

function hideddrivetip(){
if (ns6||ie){
enabletip=false
tipobj.style.visibility="hidden"
tipobj.style.left="-1000px"
tipobj.style.backgroundColor=''
tipobj.style.width=''
}
}

document.onmousemove=positiontip

</script>
<div id="apDiv1">  <script type="text/javascript">
AC_FL_RunContent( 'codebase','http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,28,0','width','61','height','31','src','swf/loading','quality','high','pluginspage','http://www.adobe.com/shockwave/download/download.cgi?P1_Prod_Version=ShockwaveFlash','wmode','transparent','movie','swf/loading' ); //end AC code
</script><noscript><object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=9,0,28,0" width="61" height="31">
    <param name="movie" value="swf/loading.swf" />
    <param name="quality" value="high" />
    <param name="wmode" value="transparent" />
    <embed src="swf/loading.swf" width="61" height="31" quality="high" pluginspage="http://www.adobe.com/shockwave/download/download.cgi?P1_Prod_Version=ShockwaveFlash" type="application/x-shockwave-flash" wmode="transparent"></embed>
  </object>
</noscript>
</div>

<br />
<br />
<table width="900" border="0" align="center">
  <tr>
    <td width="900" height="591" background="main needs/900x600 menu.gif"><table width="900" height="589" border="0">
      <tr>
        <td height="63" colspan="5" valign="top"><p align="right" onMouseOver="rollIn(this)" onMouseOut="rollOut(this)" dynamicanimation="fpAnimformatRolloverFP1" fprolloverstyle="text-decoration: underline; font-size: 12pt" language="Javascript1.2">
          <br />
          </td>
        </tr>
      <tr>
        <td width="33" height="160">&nbsp;</td>
        <td colspan="3" align="center" valign="top"><script type="text/javascript">
AC_FL_RunContent( 'codebase','http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=5,0,2,0','width','803','height','150','src','swf/mainintro','quality','high','pluginspage','http://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash','scale','noborder','bgcolor','#CC6600','movie','swf/mainintro','wmode','transparent' ); //end AC code
        </script>
          <noscript>
          <object codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=5,0,2,0" width="803" height="150" classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000">
            <param name="movie" value="swf/mainintro.swf" />
            <param name="wmode" value="transparent" />
            <param name="quality" value="high" />
            <param name="BGCOLOR" value="#CC6600" />
            <param name="SCALE" value="noborder" />
            <embed src="swf/mainintro.swf" quality="high" pluginspage="http://www.macromedia.com/shockwave/download/index.cgi?P1_Prod_Version=ShockwaveFlash" type="application/x-shockwave-flash" width="803" height="150" scale="noborder" bgcolor="#CC6600"> </embed>
          </object>
          </noscript></td>
        <td width="42">&nbsp;</td>
      </tr>
      <tr>
        <td height="56">&nbsp;</td>
        <td colspan="3" align="center" valign="bottom">
		
		        
        </td>
        <td>&nbsp;</td>
      </tr>
      <tr>
        <td height="242" colspan="5">
          
          
          
          <p align="right"><span id="clock"></span>&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>
          <p align="right"></p>          <p align="center"><A 
      onmouseover="MM_showHideLayers('m1','','show');MM_swapImage('menu1','','main buttons/b3.png','menu2','','main buttons/a2.png',1);
      ddrivetip('Click here to chat with girls')"      
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m1','','hide');hideddrivetip()"
      target="_parent" href="pages/girls.php"><br />
              <br />
              <br />
              <IMG src="main buttons/b1.png" alt="webcam girls" 
      name=menu1 width=100 
      height=100 border=0 class=image></A>
            
              <A 
      onmouseover="MM_showHideLayers('m2','','show');MM_swapImage('menu1','','main buttons/b2.png','menu2','','main buttons/a3.png','menu3','','main buttons/c2.png',1);ddrivetip('Click here to chat with boys')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m2','','hide');hideddrivetip()" 
      target="_parent" href="pages/boys.php"> <IMG class=image 
      height=100 alt="webcam boys" src="main buttons/a1.png" width=100 
      border=0 name=menu2></A>
            
              <A 
      onmouseover="MM_showHideLayers('m3','','show');MM_swapImage('menu2','','main buttons/a2.png','menu3','','main buttons/c3.png','menu4','','main buttons/d2.png',1);ddrivetip('Click here to chat with couples')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m3','','hide');hideddrivetip()" 
      target="_parent" href="pages/couples.php"><IMG class=image 
      height=100 alt="couples" src="main buttons/c1.png" width=100 border=0 
      name=menu3></A>
      
      <A 
      onmouseover="MM_showHideLayers('m4','','show');MM_swapImage('menu3','','main buttons/c2.png','menu4','','main buttons/d3.png','menu5','','main buttons/e2.png',1);ddrivetip('Click here to make money')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m4','','hide');hideddrivetip()" 
      target="_parent" href="http://www.xxxcl.com/register/index.php5"><IMG class=image 
      height=100 alt="be a model" src="main buttons/d1.png" width=100 border=0 
      name=menu4></A>
      
      <A 
      onmouseover="MM_showHideLayers('m5','','show');MM_swapImage('menu4','','main buttons/d2.png','menu5','','main buttons/e3.png','menu6','','main buttons/f2.png',1);ddrivetip('Chat longer. Click here to buy cheap minutes')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m5','','hide');hideddrivetip()" 
      target="_parent" href="pages/buy minutes.php"><IMG class=image 
      height=100 alt="buy cheap minutes" src="main buttons/e1.png" width=100 border=0 
      name=menu5></A>
      
      <A 
      onmouseover="MM_showHideLayers('m6','','show');MM_swapImage('menu5','','main buttons/e2.png','menu6','','main buttons/f3.png','menu7','','main buttons/g2.png',1);ddrivetip('Contact the Admin, leave any comment')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m6','','hide');hideddrivetip()" 
      target="_parent" href="pages/contact.php"><img class=image 
      height=100 alt="contact us" src="main buttons/f1.png" width=100 border=0 
      name=menu6 /></A>
      
      <A 
      onmouseover="MM_showHideLayers('m7','','show');MM_swapImage('menu6','','main buttons/f2.png','menu7','','main buttons/g3.png',1);ddrivetip('Questions?, click here')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m7','','hide');hideddrivetip()" 
      target="_parent" href="pages/faqs.php"><IMG class=image 
      height=100 alt="frequently asked questions" src="main buttons/g1.png" width=100 border=0 
      name=menu7></A>
      
       </p></td>
        </tr>
      
      <tr>
        <td height="56" colspan="2">&nbsp;</td>
        <td width="554" height="56" align="left" valign="baseline"><a 
      onmouseover="MM_showHideLayers('m8','','show');MM_swapImage('menu8','','main buttons/h3.png','menu9','','main buttons/i2.png',1);
      ddrivetip('Make this website youre default homepage')"      
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m8','','hide');hideddrivetip()" onclick="this.style.behavior='url(#default#homepage)';
this.setHomePage('http://www.chatanddateworld.com');"><img src="main buttons/h1.png" alt="make default homepage" 
      name="menu8" width="50" 
      height="50" border="0" class="image" id="menu8" /></a> 
      
      <a 
      onmouseover="MM_showHideLayers('m9','','show');MM_swapImage('menu8','','main buttons/h2.png','menu9','','main buttons/i3.png','menu10','','main buttons/j2.png',1);ddrivetip('Add this site to youre favorites')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m9','','hide');hideddrivetip()" href="javascript:window.external.AddFavorite(url,title);"><img src="main buttons/i1.png" alt="add to favorites" 
      name="menu9" width="50" 
      height="50" border="0" class="image" id="menu9" /></a> 
      
      <a href="pages/decrew.htm" target="_blank" 
      onmouseover="MM_showHideLayers('m10','','show');MM_swapImage('menu9','','main buttons/i2.png','menu10','','main buttons/j3.png',1);ddrivetip('View statistics')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m10','','hide');hideddrivetip()"><img src="main buttons/j1.png" alt="view statistics" 
      name="menu10" width="50" 
      height="50" border="0" class="image" id="menu10" /></a></td>
        <td width="250" align="right" valign="top"><a href="pages/decrew.htm" target="_blank" 
      onmouseover="MM_showHideLayers('m10','','show');MM_swapImage('menu9','','main buttons/i2.png','menu10','','main buttons/j3.png',1);ddrivetip('View statistics')" 
      onmouseout="MM_swapImgRestore();MM_showHideLayers('m10','','hide');hideddrivetip()">
                  </a>
                  
                  
                  </td>
        <td height="56">&nbsp;</td>
      </tr>
      
    </table>
</table>

<p align="center" class="footer"><strong>This website is best viewed in Internet Explorer 7.0&reg; with a screen resolution of 1024 x 768<br />
    Flashplayer 9.0 required (<em><a href="http://www.adobe.com/shockwave/download/download.cgi?P1_Prod_Version=ShockwaveFlash" target="_blank">download</a></em>)<br />
<a href="http://www.UseAds.com" target="_blank">UseAds.com</a> - Advertise your site at UseAds.com for only 5 Dollars a Month!<br />
 Copyright &copy;
    <script>
var mydate=new Date()
var year=mydate.getYear()
if (year < 1000)
year+=1900

document.write(""+year+"");

</script> - Chat and Date World - <a href="/privacy.php">Privacy verklaring</a> - <a href="/user_agreement.php">Gebruikersovereenkomst</a></strong>
  </span>
</p>
  
  
  
<script type="text/javascript">

if ((navigator.appName == "Microsoft Internet Explorer") && (parseInt(navigator.appVersion) >= 4)) 
{ var url="http://www.chatanddateworld.com"; var title="Chat and Date World";
document.write('<a href="javascript:window.external.AddFavorite(url,title);" ></a>');
}
    </script>
    
<div id="sDiv0">*</div>
<div id="sDiv1">*</div>
<div id="sDiv2">*</div>
<div id="sDiv3">*</div>
<div id="sDiv4">*</div>
<div id="sDiv5">*</div>
<div id="sDiv6">*</div>
<div id="sDiv7">*</div>
<div id="sDiv8">*</div>
<div id="sDiv9">*</div>









</body>
</html>