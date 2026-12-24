

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>
	Current Times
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
    
    <form name="aspnetForm" method="post" action="ShowRegions.aspx" id="aspnetForm">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="2RBW6s8o3varHjaIzDl4xvXea7+aiZRYAGK4NOv7Eklf3JGGF6wTwm9qE4K7lYrAh5pOzSBadmR9ZbUSGxm4M6MYgf2NNkklz5BAdjBrTvEPNJQsF2VIZj+RQhtJINkI7WuY3inq5mbRDg9uMA26jkbVmu/wVuVo3qZKGaFw3NvxDYufbMggbvYtKYaS2mZckfvgt6pr34xKpvSv2krW6chjEnHWriB8RvP14nUDuS0K1a+LEWD8j6LKtSIJx4eExnevH0HrCgjvS9CnGBSIilPdiq7VRH5ytSYZYFjChck46prkUJgPO30FUr+0kFlrKuj4NapXWjUgMol0E6esFNPq5gXfPefxHcFDBlBELCcUyNcHCLCboqct4M+GUg3iq/F/Q5tAs4VQrIZJXyMsUkGbNu/A9W4Fl7SyKMGhjVL0RJGzu8kRPPBQ74yTGjTL0riaS5CzswgJPoTQUFFn9bqj9qd3lpAkQpIirEPZu6PAu5AcsqBsXbh/+12pN9JyFC/TKxDjfCATFwWtApiMl3bmVPUcnReKZTEQrtMOsUOsOa1aqJi30pIfwzyBNJpKpu6rS8Oiukb9t9gAMyk2CUZn5SWFdHiDr9gNk2tUb+plzFW8cyVO90m7hiPn8HMZiOD66pCmLytXphIOUXCFjwwl8EVLVBGnatGpPuXSk2DCwiJmtmKnCST6hxsJBuQmP5t457KGncd5CjkYievjAIXrySoDQJJ99RNa0uowPy8FvMdPpMklAPB5uIONHdfBUDzpPYNMRHbI/PJ1AhqhROm4f8hx1TNL3POjm9hTbZxN7a1gQJl839esDi1CdxT6u4+lC81gHvQ8hzeyApqGwg==" />

<input type="hidden" name="__VIEWSTATEENCRYPTED" id="__VIEWSTATEENCRYPTED" value="" />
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
                    
    <div style="width: 999px; height: 550px">
<table style="width: 100%; height: 92px;">
            <tr>
                <td style="width: 436px" align="left">
                    &nbsp;</td>
                <td>
                    &nbsp;</td>
            </tr>
            <tr>
                <td style="width: 436px">
                    &nbsp;</td>
                <td>
                    &nbsp;</td>
            </tr>
            <tr>
                <td style="width: 436px">
                    &nbsp;</td>
                <td>
                   <h2> Select Region </h2></td>
            </tr>
            <tr>
                <td align="center" colspan="2">
                    <br />
                    <div>
	<table class="Grid_1" cellspacing="0" rules="all" border="1" id="ctl00_head_GridView1">
		<tr>
			<th scope="col">Regions</th>
		</tr><tr>
			<td>
                                    <a id="ctl00_head_GridView1_ctl02_HyperLink1" href="CurrentTime/africa-1.aspx">Africa</a>
                                </td>
		</tr><tr class="GridAltItem">
			<td>
                                    <a id="ctl00_head_GridView1_ctl03_HyperLink1" href="CurrentTime/south-america-2.aspx">South America</a>
                                </td>
		</tr><tr>
			<td>
                                    <a id="ctl00_head_GridView1_ctl04_HyperLink1" href="CurrentTime/north-america-3.aspx">North America</a>
                                </td>
		</tr><tr class="GridAltItem">
			<td>
                                    <a id="ctl00_head_GridView1_ctl05_HyperLink1" href="CurrentTime/europe-4.aspx">Europe</a>
                                </td>
		</tr><tr>
			<td>
                                    <a id="ctl00_head_GridView1_ctl06_HyperLink1" href="CurrentTime/asia-5.aspx">Asia</a>
                                </td>
		</tr><tr class="GridAltItem">
			<td>
                                    <a id="ctl00_head_GridView1_ctl07_HyperLink1" href="CurrentTime/australiapacific-6.aspx">Australia/Pacific</a>
                                </td>
		</tr>
	</table>
</div>
                    
                    <br />
                </td>
            </tr>
            <tr>
                <td style="width: 436px">
                    &nbsp;</td>
                <td>
                    &nbsp;</td>
            </tr>
            <tr>
                <td style="width: 436px">
                    &nbsp;</td>
                <td>
                    &nbsp;</td>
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
