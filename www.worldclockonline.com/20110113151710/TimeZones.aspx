

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>
	Time Zones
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
    
    <form name="aspnetForm" method="post" action="TimeZones.aspx" id="aspnetForm">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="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" />

<input type="hidden" name="__EVENTVALIDATION" id="__EVENTVALIDATION" value="/wEWAwL+7/WIDgLr8ZKuAQLr8e6uAdrMc/fHaji6QwfIoG6Gvs0G/nBP" />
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
                    


    <title></title>
         <link href="image/sheet_blue.css" rel="stylesheet" type="text/css" />
<link href="image/sheet_form.css" rel="stylesheet" type="text/css" />


    <div>
    
</div>
   
       
    <div>
	<table class="Grid_1" cellspacing="0" rules="all" align="center" border="1" id="ctl00_head_GridView1">
		<tr class="GridHeader">
			<th scope="col">Country Name</th><th scope="col">State</th><th scope="col">GMT</th>
		</tr><tr>
			<td>Albania</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Algeria</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Andorra</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Angola</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Anguilla</td><td>&nbsp;</td><td>-04</td>
		</tr><tr class="GridAltItem">
			<td>Antigua and Barbuda</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>Argentina</td><td>&nbsp;</td><td>-03</td>
		</tr><tr class="GridAltItem">
			<td>Armenia</td><td>&nbsp;</td><td>+04</td>
		</tr><tr>
			<td>Aruba</td><td>&nbsp;</td><td>-04</td>
		</tr><tr class="GridAltItem">
			<td>Australia</td><td>Adelaide</td><td>+09.5</td>
		</tr><tr>
			<td>Australia</td><td>Brisbane</td><td>+10</td>
		</tr><tr class="GridAltItem">
			<td>Australia</td><td>Canberra</td><td>+10</td>
		</tr><tr>
			<td>Australia</td><td>Darwin</td><td>+09.5</td>
		</tr><tr class="GridAltItem">
			<td>Australia</td><td>Hobart</td><td>+10</td>
		</tr><tr>
			<td>Australia</td><td>Melbourne</td><td>+10</td>
		</tr><tr class="GridAltItem">
			<td>Australia</td><td>Perth</td><td>+8</td>
		</tr><tr>
			<td>Australia</td><td>Sydney</td><td>+10</td>
		</tr><tr class="GridAltItem">
			<td>Austria</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Azerbaijan</td><td>&nbsp;</td><td>+04</td>
		</tr><tr class="GridAltItem">
			<td>Bahamas</td><td>&nbsp;</td><td>-05</td>
		</tr><tr>
			<td>Bahrain</td><td>&nbsp;</td><td>+03</td>
		</tr><tr class="GridAltItem">
			<td>Bangladesh</td><td>&nbsp;</td><td>+06</td>
		</tr><tr>
			<td>Barbados</td><td>&nbsp;</td><td>-04</td>
		</tr><tr class="GridAltItem">
			<td>Belarus</td><td>&nbsp;</td><td>+03</td>
		</tr><tr>
			<td>Belgium</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Belize</td><td>&nbsp;</td><td>-06</td>
		</tr><tr>
			<td>Benin</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Bermuda</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>Bhutan</td><td>&nbsp;</td><td>+05.5</td>
		</tr><tr class="GridAltItem">
			<td>Bolivia</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>Bosnia</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Botswana</td><td>&nbsp;</td><td>+02</td>
		</tr><tr>
			<td>Brazil</td><td>&nbsp;</td><td>-03</td>
		</tr><tr class="GridAltItem">
			<td>Brunei</td><td>&nbsp;</td><td>+08</td>
		</tr><tr>
			<td>Bulgaria</td><td>&nbsp;</td><td>+02</td>
		</tr><tr class="GridAltItem">
			<td>Burkina Faso</td><td>&nbsp;</td><td>+0</td>
		</tr><tr>
			<td>Burundi</td><td>&nbsp;</td><td>+02</td>
		</tr><tr class="GridAltItem">
			<td>Cambodia</td><td>&nbsp;</td><td>+07</td>
		</tr><tr>
			<td>Cameroon</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Canada</td><td>Alberta</td><td>-7</td>
		</tr><tr>
			<td>Canada</td><td>British Columbia</td><td>-8</td>
		</tr><tr class="GridAltItem">
			<td>Canada</td><td>Manitoba</td><td>-6</td>
		</tr><tr>
			<td>Canada</td><td>New Brunswick</td><td>-4</td>
		</tr><tr class="GridAltItem">
			<td>Canada</td><td>Newfoundlandand Labrador</td><td>-03.5</td>
		</tr><tr>
			<td>Canada</td><td>Northwest Territories</td><td>-7</td>
		</tr><tr class="GridAltItem">
			<td>Canada</td><td>Nova Scotia</td><td>-4</td>
		</tr><tr>
			<td>Canada</td><td>Ontario</td><td>-5</td>
		</tr><tr class="GridAltItem">
			<td>Canada</td><td>Prince Edward Island</td><td>-4</td>
		</tr><tr>
			<td>Canada</td><td>Quebec</td><td>-4</td>
		</tr><tr class="GridAltItem">
			<td>Canada</td><td>Saskatchewan</td><td>-6</td>
		</tr><tr>
			<td>Canada</td><td>Yukon Territory</td><td>-8</td>
		</tr><tr class="GridAltItem">
			<td>Cape Verde Islands</td><td>&nbsp;</td><td>-01</td>
		</tr><tr>
			<td>Cayman Islands</td><td>&nbsp;</td><td>-05</td>
		</tr><tr class="GridAltItem">
			<td>Central Africa Republic</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Chad</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Chile</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>China</td><td>&nbsp;</td><td>+08</td>
		</tr><tr class="GridAltItem">
			<td>Columbia</td><td>&nbsp;</td><td>-05</td>
		</tr><tr>
			<td>Comoros Island</td><td>&nbsp;</td><td>+03</td>
		</tr><tr class="GridAltItem">
			<td>Congo</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Cook Islands</td><td>&nbsp;</td><td>-10</td>
		</tr><tr class="GridAltItem">
			<td>Costa Rica</td><td>&nbsp;</td><td>-06</td>
		</tr><tr>
			<td>Croatia</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>Cuba</td><td>&nbsp;</td><td>-03</td>
		</tr><tr>
			<td>Cyprus</td><td>&nbsp;</td><td>+02</td>
		</tr><tr class="GridAltItem">
			<td>Czech Republic</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Democratic Republic of Congo (Zaire)</td><td>&nbsp;</td><td>+02</td>
		</tr><tr class="GridAltItem">
			<td>Denmark</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Diego Garcia</td><td>&nbsp;</td><td>+05</td>
		</tr><tr class="GridAltItem">
			<td>Djibouti</td><td>&nbsp;</td><td>+03</td>
		</tr><tr>
			<td>Dominica Islands</td><td>&nbsp;</td><td>-04</td>
		</tr><tr class="GridAltItem">
			<td>Dominican Republic</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>Ecuador</td><td>&nbsp;</td><td>-05</td>
		</tr><tr class="GridAltItem">
			<td>Egypt</td><td>&nbsp;</td><td>+02</td>
		</tr><tr>
			<td>El Salvador</td><td>&nbsp;</td><td>-06</td>
		</tr><tr class="GridAltItem">
			<td>Equatorial Guinea</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Eritrea</td><td>&nbsp;</td><td>+03</td>
		</tr><tr class="GridAltItem">
			<td>Estonia</td><td>&nbsp;</td><td>+03</td>
		</tr><tr>
			<td>Ethiopia</td><td>&nbsp;</td><td>+03</td>
		</tr><tr class="GridAltItem">
			<td>Falkland Islands</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>Fiji Islands</td><td>&nbsp;</td><td>+12</td>
		</tr><tr class="GridAltItem">
			<td>Finland</td><td>&nbsp;</td><td>+02</td>
		</tr><tr>
			<td>France</td><td>&nbsp;</td><td>+01</td>
		</tr><tr class="GridAltItem">
			<td>French Guiana&#160;</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>French Polynesia</td><td>&nbsp;</td><td>-10</td>
		</tr><tr class="GridAltItem">
			<td>Gabon</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Georgia</td><td>&nbsp;</td><td>+04</td>
		</tr><tr class="GridAltItem">
			<td>Germany</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Ghana</td><td>&nbsp;</td><td>+0</td>
		</tr><tr class="GridAltItem">
			<td>Gibraltar</td><td>&nbsp;</td><td>+01</td>
		</tr><tr>
			<td>Greece</td><td>&nbsp;</td><td>+02</td>
		</tr><tr class="GridAltItem">
			<td>Greenland</td><td>&nbsp;</td><td>-03</td>
		</tr><tr>
			<td>Grenada</td><td>&nbsp;</td><td>-04</td>
		</tr><tr class="GridAltItem">
			<td>Guadeloupe</td><td>&nbsp;</td><td>-04</td>
		</tr><tr>
			<td>Guam</td><td>&nbsp;</td><td>+10</td>
		</tr><tr class="GridAltItem">
			<td>Guatemala</td><td>&nbsp;</td><td>-06</td>
		</tr><tr>
			<td>Guinea Bissau</td><td>&nbsp;</td><td>-01</td>
		</tr><tr class="GridAltItem">
			<td>Guyana</td><td>&nbsp;</td><td>-03</td>
		</tr><tr>
			<td>Haiti</td><td>&nbsp;</td><td>-05</td>
		</tr><tr class="GridAltItem">
			<td>Honduras</td><td>&nbsp;</td><td>-06</td>
		</tr><tr>
			<td colspan="3"><table border="0">
				<tr>
					<td><span>1</span></td><td><a href="javascript:__doPostBack('ctl00$head$GridView1','Page$2')">2</a></td><td><a href="javascript:__doPostBack('ctl00$head$GridView1','Page$3')">3</a></td>
				</tr>
			</table></td>
		</tr>
	</table>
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
