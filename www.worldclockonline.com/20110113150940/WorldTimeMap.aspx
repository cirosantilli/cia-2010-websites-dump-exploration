

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>
	World Time Map
</title><link href="image/sheet_blue.css" rel="stylesheet" type="text/css" /><link /><link href="image/sheet_form.css" rel="stylesheet" type="text/css" /><link />


<SCRIPT LANGUAGE="JavaScript"> 
  
  function display() { 
    var Today = new Date(); 
    var hours = Today.getHours(); 
    var min = Today.getMinutes(); 
    var sec = Today.getSeconds(); 
    var Time = ((hours > 12) ? hours - 12 :(hours == 0) ? 12 :hours); 
    Time += ((min < 10) ? ":0" : ":") + min; 
    Time += ((sec < 10) ? ":0" : ":") + sec; 
    Time += (hours >= 12) ? " PM" : " AM"; 
    document.getElementById("ctl00_Label_Time").innerHTML=Time; 
    setTimeout("display()",1000); 
  }
</SCRIPT> 


<SCRIPT LANGUAGE="JavaScript"> 
  
  function drawTime() { 
    var Today = new Date(); 
    var hours = Today.getHours(); 
    var min = Today.getMinutes(); 
    var sec = Today.getSeconds(); 
    var Time = ((hours > 12) ? hours - 12 :(hours == 0) ? 12 :hours); 
    Time += ((min < 10) ? ":0" : ":") + min; 
    Time += ((sec < 10) ? ":0" : ":") + sec; 
    Time += (hours >= 12) ? " PM" : " AM"; 
    calculateAndDraw(hours, min, sec);
    document.getElementById("ctl00_Label_Time").innerHTML=Time; 
    setTimeout("drawTime()",1000); 
  } 


</SCRIPT> 


<SCRIPT LANGUAGE="JavaScript"> 
  
  function drawLabelTime() { 
  
  var Today =new Date(document.getElementById("ctl00_Label_Time").innerText);

    if(document.getElementById("ctl00_head_Label2")!=null)
    {
       Today =new Date(document.getElementById("ctl00_head_Label2").innerText);
    }
  
    
    //var Today = new Date(document.getElementById("ctl00_head_Label2").innerText);
    
    
    var hours = Today.getHours(); 
    //alert (hours);
    var min = Today.getMinutes(); 
    var sec = Today.getSeconds(); 
    var Time = ((hours > 12) ? hours - 12 :(hours == 0) ? 12 :hours); 
    Time += ((min < 10) ? ":0" : ":") + min; 
    Time += ((sec < 10) ? ":0" : ":") + sec; 
    Time += (hours >= 12) ? " PM" : " AM"; 
    
    //calculateAndDraw(hours, min, sec);
    
    if(document.getElementById("ctl00_head_Label2")!=null)
    {
    document.getElementById("ctl00_head_Label2").innerHTML=Time; 
    setTimeout("drawLabelTime()",1000); 
    }
    
    
  } 


</SCRIPT>
 




<script type="text/javascript">
    
       var hourHandLength = 25;
       var minuteHandLength = 40;
       var secHandLength = 42;
       var hourHandColor = "Red";
       var minuteHandColor = "Red";
       var secHandColor = "Red";

       function calculateAndDraw(h, m, s) {
           clearTime();
           if (s == 45)
               var a = 2;
           x2 = 45 * Math.cos(((s - 15) / 30) * Math.PI);
           y2 = 45 * Math.sin(((s - 15) / 30) * Math.PI);
           x2 = Math.round(x2);
           y2 = Math.round(y2);
           drawLine(61, 61, x2 + 61, y2 + 61, 0, secHandColor);
           x2 = 40 * Math.cos(((m - 15) / 30) * Math.PI);
           y2 = 40 * Math.sin(((m - 15) / 30) * Math.PI);
           x2 = Math.round(x2);
           y2 = Math.round(y2);
           drawLine(61, 61, x2 + 61, y2 + 61, 1, minuteHandColor);
           if (m > 25 && m <= 40) {
               h = h + 0.5;
           }
           else if (m > 40 && m <= 59) {
               h = h + 1;
           }

           x2 = 25 * Math.cos(((h - 3) / 6) * Math.PI);
           y2 = 25 * Math.sin(((h - 3) / 6) * Math.PI);
           x2 = Math.round(x2);
           y2 = Math.round(y2);
           drawLine(61, 61, x2 + 61, y2 + 61, 1, hourHandColor);
       }
       var backbuffer = "";
       function drawPixel() {
          
           document.getElementById("ctl00_head_clock").innerHTML = backbuffer;
       }
       function clearTime() {
           document.getElementById("ctl00_head_clock").innerHTML = "";
           backbuffer = "";
       }
       
          function findPosX(obj)
          {
            var curleft = 0;
            if(obj.offsetParent)
                while(1) 
                {
                  curleft += obj.offsetLeft;
                  if(!obj.offsetParent)
                    break;
                  obj = obj.offsetParent;
                }
            else if(obj.x)
                curleft += obj.x;
            return curleft;
          }

          function findPosY(obj)
          {
            var curtop = 0;
            if(obj.offsetParent)
                while(1)
                {
                  curtop += obj.offsetTop;
                  if(!obj.offsetParent)
                    break;
                  obj = obj.offsetParent;
                }
            else if(obj.y)
                curtop += obj.y;
            return curtop;
          }

             
       
       function setPixel(x, y, w, h, color) {
            //alert( "x : " + findPosX(document.getElementById("ctl00_head_clock")) + "   y : " + findPosY(document.getElementById("ctl00_head_clock")));
            x = x + findPosX(document.getElementById("ctl00_head_clock"));
            y = y + findPosY(document.getElementById("ctl00_head_clock"));
            this.backbuffer += '<div style="position:absolute; Left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;background-color:' + color + ';overflow:hidden;"></div>';
       }
       
       


       function drawLine(x1, y1, x2, y2, t, color) {
           //Always draw from left to right. This makes the algorithm much easier...
           if (x1 > x2) {
               var tmpx = x1; var tmpy = y1;
               x1 = x2; y1 = y2;
               x2 = tmpx; y2 = tmpy;
           }

           var dx = x2 - x1;
           var dy = y2 - y1; var sy = 1;
           if (dy < 0) {
               sy = -1;
               dy = -dy;
           }

           dx = dx << 1; dy = dy << 1;
           if (dy <= dx) {
               var fraction = dy - (dx >> 1);
               var mx = x1;
               while (x1 != x2) {
                   x1++;
                   if (fraction >= 0) {
                       setPixel(mx, y1, x1 - mx + t, 1 + t, color);
                       y1 += sy;
                       mx = x1;
                       fraction -= dx;
                   }
                   fraction += dy;
               }
               setPixel(mx, y1, x1 - mx + t, 1 + t, color);
           }
           else {
               var fraction = dx - (dy >> 1);
               var my = y1;
               if (sy > 0) {
                   while (y1 != y2) {
                       y1++;
                       if (fraction >= 0) {
                           this.setPixel(x1++, my, 1 + t, y1 - my + t, color);
                           my = y1;
                           fraction -= dy;
                       }
                       fraction += dx;
                   }
                   setPixel(x1, my, 1 + t, y1 - my + t, color);
               }
               else {
                   while (y1 != y2) {
                       y1--;
                       if (fraction >= 0) {
                           this.setPixel(x1++, y1, 1 + t, my - y1 + t, color);
                           my = y1;
                           fraction -= dy;
                       }
                       fraction += dx;
                   }
                   setPixel(x1, y1, 1 + t, my - y1 + t, color);
               }

           }
           
           drawPixel();
       }

</script>





    <script type="text/JavaScript">
<!--
        function MM_swapImgRestore() { //v3.0
            var i, x, a = document.MM_sr; for (i = 0; a && i < a.length && (x = a[i]) && x.oSrc; i++) x.src = x.oSrc;
        }

        function MM_preloadImages() { //v3.0
            var d = document; if (d.images) {
                if (!d.MM_p) d.MM_p = new Array();
                var i, j = d.MM_p.length, a = MM_preloadImages.arguments; for (i = 0; i < a.length; i++)
                    if (a[i].indexOf("#") != 0) { d.MM_p[j] = new Image; d.MM_p[j++].src = a[i]; }
            }
        }

        function MM_findObj(n, d) { //v4.01
            var p, i, x; if (!d) d = document; if ((p = n.indexOf("?")) > 0 && parent.frames.length) {
                d = parent.frames[n.substring(p + 1)].document; n = n.substring(0, p);
            }
            if (!(x = d[n]) && d.all) x = d.all[n]; for (i = 0; !x && i < d.forms.length; i++) x = d.forms[i][n];
            for (i = 0; !x && d.layers && i < d.layers.length; i++) x = MM_findObj(n, d.layers[i].document);
            if (!x && d.getElementById) x = d.getElementById(n); return x;
        }

        function MM_swapImage() { //v3.0
            var i, j = 0, x, a = MM_swapImage.arguments; document.MM_sr = new Array; for (i = 0; i < (a.length - 2); i += 3)
                if ((x = MM_findObj(a[i])) != null) { document.MM_sr[j++] = x; if (!x.oSrc) x.oSrc = x.src; x.src = a[i + 2]; }
        }
//-->
    </script>

    <style type="text/css">
        body, td, th
        {
            font-family: Verdana;
            font-size: 11px;
            color:Black;
        }
        body
        {
            margin-left: 0px;
            margin-top: 0px;
            margin-right: 0px;
            margin-bottom: 0px;
        }
    </style>
</head>

        
<body bgcolor="#FFFFFF" onLoad="display(),drawTime()"  return true";MM_preloadImages('images/index_03.jpg','images/index_04.jpg','images/index_05.jpg','images/index_06.jpg','images/index_07.jpg','images/index_08.jpg','images/index_09.jpg','images/index_10.jpg','images/index_11.jpg');">
    
    <form name="aspnetForm" method="post" action="WorldTimeMap.aspx" id="aspnetForm">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="/wEPDwUKLTkzNDE5MTI3MGRkIWIfCr09xcRSJ59mOsjP8ravNo8=" />

    <table width="999" border="0" align="center" cellpadding="0" cellspacing="0" 
        style="height: 840px">
        <tr>
            <td style="background-image: url('image/BorderLeft.png'); background-position:right; background-repeat:repeat-y; width:43 ;
                " align="right" valign="top" rowspan="4">
                 <img src ="image/BorderLeft.png" alt="" /></td>
            <td colspan="11" style="background-image: url(images/index_01.jpg); width: 999px;
                height: 121px" align="right" valign="top">
                <span id="ctl00_Label_Time" style="display:inline-block;margin-left: 0px"><b><font color="White"></font></b></span>
                &nbsp;
            </td>
            <td style="background-image: url('image/BorderRight.png'); background-position:left; background-repeat:repeat-y; width:43 ;
                " align="right" valign="top" rowspan="4"> <img src ="image/BorderRight.png" alt="" /></td>
        </tr>
        <tr>
            <td>
                <img src="images/index_02.jpg" width="65" height="32" alt="">
            </td>
            <td>
                <a href="WorldTimeMap.aspx"  onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image12','','images/index_03.jpg',1)">
                    <img src="images/black/index_03.jpg" name="Image12" width="112" height="32" border="0"></a>
            </td>
            <td>
                <a href="CountriesAnalogClock.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image13','','images/index_04.jpg',1)">
                    <img src="images/black/index_04.jpg" name="Image13" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="ShowRegions.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image14','','images/index_05.jpg',1)">
                    <img src="images/black/index_05.jpg" name="Image14" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="current_time.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image15','','images/index_06.jpg',1)">
                    <img src="images/black/index_06.jpg" name="Image15" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="TimeZones.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image16','','images/index_07.jpg',1)">
                    <img src="images/black/index_07.jpg" name="Image16" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="Timezone_abbreviations.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image17','','images/index_08.jpg',1)">
                    <img src="images/black/index_08.jpg" name="Image17" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="UserLogin.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image18','','images/index_09.jpg',1)">
                    <img src="images/black/index_09.jpg" name="Image18" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="ReadXML.aspx" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image19','','images/index_10.jpg',1)">
                    <img src="images/black/index_10.jpg" name="Image19" width="92" height="32" border="0"></a>
            </td>
            <td>
                <a href="#" onmouseout="MM_swapImgRestore()" onmouseover="MM_swapImage('Image20','','images/index_11.jpg',1)">
                    <img src="images/black/index_11.jpg" name="Image20" width="93" height="32" border="0"></a>
            </td>
            <td>
                <img src="images/index_12.jpg" width="85" height="32" alt=""> </td>
                
        </tr>
        <tr>
            <td colspan="11" valign="top">
                <div style="width: 999px;">
                    
 
    <div align="center">

<a id="ctl00_head_HyperLink1" class="my_h1" href="WorldTimeMap.aspx" style="display:inline-block;">World Time 
        Map</a>

        <a id="ctl00_head_HyperLink2" class="my_h1" href="AustraliaTimeMap.aspx" style="display:inline-block;">Australia 
        Time Map</a>

        <a id="ctl00_head_HyperLink3" class="my_h1" href="CanadaTimeMap.aspx" style="display:inline-block;">Canada 
        Time Map</a>

        <a id="ctl00_head_HyperLink4" class="my_h1" href="USATimeMap.aspx" style="display:inline-block;">USA Time Map</a>
                   <a href="javascript:changeOff()"><img src="image/zoom_in.jpg" />Zoom In </a> 
                    &nbsp;<a href="javascript:reducesize()"><img src="image/zoom_out.jpg" />Zoom Out</a> 
                    &nbsp;<a href="javascript:normal()"><img src="image/Actual_size.jpg" />Normal</a> 

</div>
<div align="center">
<div id="ctl00_head_WorldMap">
	
<script language="javascript" type="text/javascript">

 function innershow()
{
 w = document.getElementById("worldClock");
 return w.offsetHeight;
 
 }
  function innershowwidth()
{
 a = document.getElementById("worldClock");
  return a.offsetWidth;
 }

function normal(amount)
{


	 var z = 559;
  var b = 998;
w.style.height =z + 0+'px';	
a.style.width=b + 0+'px';

} 
 
function changeOff(amount)
{
 //amount = 600-getOff();
// var y = getOff();
//x.style.height = y + 2+'px';

 var z = innershow();
  var b = innershowwidth();
	w.style.height = z + 10+'px';	
	a.style.width = b + 10+'px';

}
function reducesize(amount)
{

	var z = innershow();
	var b = innershowwidth();
	

	w.style.height = z - 10+'px';	
	a.style.width = b - 10+'px';
	
	//alert(b +"px");
	//alert(d +"px");
}
</script>
 						
  
 <script language="JavaScript" type="text/javascript">
<!--
//v1.7
// Flash Player Version Detection
// Detect Client Browser type
// Copyright 2005-2008 Adobe Systems Incorporated.  All rights reserved.
var isIE  = (navigator.appVersion.indexOf("MSIE") != -1) ? true : false;
var isWin = (navigator.appVersion.toLowerCase().indexOf("win") != -1) ? true : false;
var isOpera = (navigator.userAgent.indexOf("Opera") != -1) ? true : false;
function ControlVersion()
{
	var version;
	var axo;
	var e;
	// NOTE : new ActiveXObject(strFoo) throws an exception if strFoo isn't in the registry
	try {
		// version will be set for 7.X or greater players
		axo = new ActiveXObject("ShockwaveFlash.ShockwaveFlash.7");
		version = axo.GetVariable("$version");
	} catch (e) {
	}
	if (!version)
	{
		try {
			// version will be set for 6.X players only
			axo = new ActiveXObject("ShockwaveFlash.ShockwaveFlash.6");
			
			// installed player is some revision of 6.0
			// GetVariable("$version") crashes for versions 6.0.22 through 6.0.29,
			// so we have to be careful. 
			
			// default to the first public version
			version = "WIN 6,0,21,0";
			// throws if AllowScripAccess does not exist (introduced in 6.0r47)		
			axo.AllowScriptAccess = "always";
			// safe to call for 6.0r47 or greater
			version = axo.GetVariable("$version");
		} catch (e) {
		}
	}
	if (!version)
	{
		try {
			// version will be set for 4.X or 5.X player
			axo = new ActiveXObject("ShockwaveFlash.ShockwaveFlash.3");
			version = axo.GetVariable("$version");
		} catch (e) {
		}
	}
	if (!version)
	{
		try {
			// version will be set for 3.X player
			axo = new ActiveXObject("ShockwaveFlash.ShockwaveFlash.3");
			version = "WIN 3,0,18,0";
		} catch (e) {
		}
	}
	if (!version)
	{
		try {
			// version will be set for 2.X player
			axo = new ActiveXObject("ShockwaveFlash.ShockwaveFlash");
			version = "WIN 2,0,0,11";
		} catch (e) {
			version = -1;
		}
	}
	
	return version;
}
// JavaScript helper required to detect Flash Player PlugIn version information
function GetSwfVer(){
	// NS/Opera version >= 3 check for Flash plugin in plugin array
	var flashVer = -1;
	
	if (navigator.plugins != null && navigator.plugins.length > 0) {
		if (navigator.plugins["Shockwave Flash 2.0"] || navigator.plugins["Shockwave Flash"]) {
			var swVer2 = navigator.plugins["Shockwave Flash 2.0"] ? " 2.0" : "";
			var flashDescription = navigator.plugins["Shockwave Flash" + swVer2].description;
			var descArray = flashDescription.split(" ");
			var tempArrayMajor = descArray[2].split(".");			
			var versionMajor = tempArrayMajor[0];
			var versionMinor = tempArrayMajor[1];
			var versionRevision = descArray[3];
			if (versionRevision == "") {
				versionRevision = descArray[4];
			}
			if (versionRevision[0] == "d") {
				versionRevision = versionRevision.substring(1);
			} else if (versionRevision[0] == "r") {
				versionRevision = versionRevision.substring(1);
				if (versionRevision.indexOf("d") > 0) {
					versionRevision = versionRevision.substring(0, versionRevision.indexOf("d"));
				}
			}
			var flashVer = versionMajor + "." + versionMinor + "." + versionRevision;
		}
	}
	// MSN/WebTV 2.6 supports Flash 4
	else if (navigator.userAgent.toLowerCase().indexOf("webtv/2.6") != -1) flashVer = 4;
	// WebTV 2.5 supports Flash 3
	else if (navigator.userAgent.toLowerCase().indexOf("webtv/2.5") != -1) flashVer = 3;
	// older WebTV supports Flash 2
	else if (navigator.userAgent.toLowerCase().indexOf("webtv") != -1) flashVer = 2;
	else if ( isIE && isWin && !isOpera ) {
		flashVer = ControlVersion();
	}	
	return flashVer;
}
// When called with reqMajorVer, reqMinorVer, reqRevision returns true if that version or greater is available
function DetectFlashVer(reqMajorVer, reqMinorVer, reqRevision)
{
	versionStr = GetSwfVer();
	if (versionStr == -1 ) {
		return false;
	} else if (versionStr != 0) {
		if(isIE && isWin && !isOpera) {
			// Given "WIN 2,0,0,11"
			tempArray         = versionStr.split(" "); 	// ["WIN", "2,0,0,11"]
			tempString        = tempArray[1];			// "2,0,0,11"
			versionArray      = tempString.split(",");	// ['2', '0', '0', '11']
		} else {
			versionArray      = versionStr.split(".");
		}
		var versionMajor      = versionArray[0];
		var versionMinor      = versionArray[1];
		var versionRevision   = versionArray[2];
        	// is the major.revision >= requested major.revision AND the minor version >= requested minor
		if (versionMajor > parseFloat(reqMajorVer)) {
			return true;
		} else if (versionMajor == parseFloat(reqMajorVer)) {
			if (versionMinor > parseFloat(reqMinorVer))
				return true;
			else if (versionMinor == parseFloat(reqMinorVer)) {
				if (versionRevision >= parseFloat(reqRevision))
					return true;
			}
		}
		return false;
	}
}
function AC_AddExtension(src, ext)
{
  if (src.indexOf('?') != -1)
    return src.replace(/\?/, ext+'?'); 
  else
    return src + ext;
}
function AC_Generateobj(objAttrs, params, embedAttrs) 
{ 
  var str = '';
  if (isIE && isWin && !isOpera)
  {
    str += '<object ';
    for (var i in objAttrs)
    {
      str += i + '="' + objAttrs[i] + '" ';
    }
    str += '>';
    for (var i in params)
    {
      str += '<param name="' + i + '" value="' + params[i] + '" /> ';
    }
    str += '</object>';
  }
  else
  {
    str += '<embed ';
    for (var i in embedAttrs)
    {
      str += i + '="' + embedAttrs[i] + '" ';
    }
    str += '> </embed>';
  }
  document.write(str);
}
function AC_FL_RunContent(){
  var ret = 
    AC_GetArgs
    (  arguments, ".swf", "movie", "clsid:d27cdb6e-ae6d-11cf-96b8-444553540000"
     , "application/x-shockwave-flash"
    );
  AC_Generateobj(ret.objAttrs, ret.params, ret.embedAttrs);
}
function AC_SW_RunContent(){
  var ret = 
    AC_GetArgs
    (  arguments, ".dcr", "src", "clsid:166B1BCA-3F9C-11CF-8075-444553540000"
     , null
    );
  AC_Generateobj(ret.objAttrs, ret.params, ret.embedAttrs);
}
function AC_GetArgs(args, ext, srcParamName, classid, mimeType){
  var ret = new Object();
  ret.embedAttrs = new Object();
  ret.params = new Object();
  ret.objAttrs = new Object();
  for (var i=0; i < args.length; i=i+2){
    var currArg = args[i].toLowerCase();    
    switch (currArg){	
      case "classid":
        break;
      case "pluginspage":
        ret.embedAttrs[args[i]] = args[i+1];
        break;
      case "src":
      case "movie":	
        args[i+1] = AC_AddExtension(args[i+1], ext);
        ret.embedAttrs["src"] = args[i+1];
        ret.params[srcParamName] = args[i+1];
        break;
      case "onafterupdate":
      case "onbeforeupdate":
      case "onblur":
      case "oncellchange":
      case "onclick":
      case "ondblclick":
      case "ondrag":
      case "ondragend":
      case "ondragenter":
      case "ondragleave":
      case "ondragover":
      case "ondrop":
      case "onfinish":
      case "onfocus":
      case "onhelp":
      case "onmousedown":
      case "onmouseup":
      case "onmouseover":
      case "onmousemove":
      case "onmouseout":
      case "onkeypress":
      case "onkeydown":
      case "onkeyup":
      case "onload":
      case "onlosecapture":
      case "onpropertychange":
      case "onreadystatechange":
      case "onrowsdelete":
      case "onrowenter":
      case "onrowexit":
      case "onrowsinserted":
      case "onstart":
      case "onscroll":
      case "onbeforeeditfocus":
      case "onactivate":
      case "onbeforedeactivate":
      case "ondeactivate":
      case "type":
      case "codebase":
      case "id":
        ret.objAttrs[args[i]] = args[i+1];
        break;
      case "width":
      case "height":
      case "align":
      case "vspace": 
      case "hspace":
      case "class":
      case "title":
      case "accesskey":
      case "name":
      case "tabindex":
        ret.embedAttrs[args[i]] = ret.objAttrs[args[i]] = args[i+1];
        break;
      default:
        ret.embedAttrs[args[i]] = ret.params[args[i]] = args[i+1];
    }
  }
  ret.objAttrs["classid"] = classid;
  if (mimeType) ret.embedAttrs["type"] = mimeType;
  return ret;
}
// -->
</script>
</head>
<body bgcolor="#ffffff">
<!--url's used in the movie-->
<!--text used in the movie-->
<!-- saved from url=(0013)about:internet -->





<div style="width: 999px; height: 590px; overflow:scroll;">

<div id="inner">
    
        <object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=10,0,0,0"
            width="998" height="559" align="middle">
            <param name="allowScriptAccess" value="sameDomain" />
            <param name="allowFullScreen" value="false" />
            <param name="movie" value="worldClock.swf" />
            <param name="quality" value="high" />
            <param name="bgcolor" value="#ffffff" />
            <embed src="worldClock.swf" quality="high" bgcolor="#ffffff" width="998" height="559"
                name="worldClock" align="middle" allowscriptaccess="sameDomain" allowfullscreen="false"
                 id="worldClock" type="application/x-shockwave-flash" pluginspage="http://www.adobe.com/go/getflashplayer"></embed>
        </object>
    
    </div>
</div>

    
</div>
</div>

<div>
          <br />
          <br />
    </div>
    

                </div>
            </td>
        </tr>
        <tr>
            <td height="72" colspan="11" valign="top" background="images/line.jpg">
                <div align="center" width: 999px;>
                    <br>
                    <br>
                    Copyright &copy; 2010-2010 worldclock.com. All rights reserved.<br>
                </div>
            </td>
        </tr>
        <tr><td></td>
            <td height="72" colspan="11" valign="top" style="background-image: url('image/BorderBottom.png'); background-position:top; background-repeat:repeat-x; width:43 ">
                <img src ="image/BorderBottom.png" alt="" />
                    &nbsp;</td>
        </tr>
    </table>
    <!-- End ImageReady Slices -->
    </form>
</body>
</html>
