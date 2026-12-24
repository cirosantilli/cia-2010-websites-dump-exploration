

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head><title>
	Region Time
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
    
    <form name="aspnetForm" method="post" action="current_time.aspx" id="aspnetForm">
<input type="hidden" name="__VIEWSTATE" id="__VIEWSTATE" value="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" />

<input type="hidden" name="__VIEWSTATEENCRYPTED" id="__VIEWSTATEENCRYPTED" value="" />
<input type="hidden" name="__EVENTVALIDATION" id="__EVENTVALIDATION" value="4Y1SVtzlBRoIV7B9LqoEvSClYE6K8xPsC1sD3wyyM/Aud5oqCnzNU5uf+ENC5JjP+8/Dygdtco7VCkJPZtjIzh8NRrnLFx+mylw7oVDs8nKt2bHEhyLnr/dkn7hEHzjxP8DaaWBhhCUjoCiOo2BzSV12NjLru1PhtdJjUyHXzjsO/dOuIy2e6i+6WNpLiVQz4ZR37WuVwUzjtdj7Ry4YGjVrtLODaGIfdBjLd8pPUrpBU9PWrp5onQZoC2ULql8cbQtEQQsBX2LEL6ngnJaAvg8xTRTBD42JjasaJGonTLSTIh8EfczhodNKwmnfRJM9GYBBKDYUkMFUNdPSYEmbKpYEptU2YTfYM4YA1cQJVxW8bD8DHATI/8mcT/wcHGrCtsyEbVr7A2HTulSD+f2nP0rb1hnoNHvV9Rt34G7jnTKl9X9eDh+B7bl+Za8xsqA6RzZIXWwzCLl1E5N2NsIe/VnwJ9PKyd3ELr9cjZmKuubuYhFlNb1m/TNbDJ039PTP4MakCAlkgsZmus47G690ErhwN6IXHVdZSZmhxPP+peO1W8jCV1R4UGlQdQyK6f9DjHLPq6U35uztg2DMd/FfF0K7kaTwdQK93gFncBYvCkdzl5fXVyAleQCv4qmGUHa27a8sp0tVAwsHrvGgYB10K9il0cnEL8Rwo+3XPC7911yblAXxDItduYrwW4xlf3B6S9/fJACEowgXti015Dzy0eoeY6Ivwt/Dm6iIAdVQ96ETG+ClsHSigJiLBxATHuwVRs3STSvp7csyNEekCfYVMep07qywXBf/Ah2Is5t2a87pxxNa9L9g13VopzYlM2IziFYi9jibA89I4dzjStDjftFvryspmhSVQFt4Ssv0vOFo9MWwYdukEoqCJ6aysasmF8UgPulCdtm2T3oB1wEuEoaWi04Xsmnj72tjDdiVmaOgYRKs0Tfbk0sU4XibUhx51M+CqzQkNfgjks3E7HhRJIxWMRwrogThplznyXoBXcc7z46pmK90CLl6Se8xP4qU5ajLJEJXOGL8xFkwWYn/7jHA4FpgkWfGmg19+fiQKGL5NgBHpH6GbrHXglQFr2ODiPtpw6Q6E7rACGHlLlfFOOuzrYsaLHzGny/IBC6U+s/DGxsABlqJduAa8y2ga7z6xjDab+ZkOglHDoqdqHm3iRCFCCTXd+U1WjyaowC77nJohnyV/tIS8XBx1X9EJ7IM1ZhDEa1yN7kTw44TH9DfiWMAQKGmhu/S6togr3qRujl48IlsdASv5h1rI7i/MVgynB3mOU78GoaWKAii4u14GDyv/R1hvcxRSN1sJsnDUUlJN8K23Q8EAuTjhl42fqF21w4QUO/dXkhnFRjB5YvX9fLPjVvUugRcR7o6WhYdxNGcmhNsg7CPZDetrumhTvHT4HqQTtx4sMKB0/u8DEy1YFkEcLHUWkfXTlbGWI7Ule0WzXM/Mu/hvmTpV73XG+zCK5i9NJVkKqPm2roWeS4/xCZp0YFWMLOpI9l/L4SzKVPlJgh+LP7rxyJcpxMCE2qTg+3FnN2hv1GdYGLDWUTI68lm31DgqRmFVPk7YRk+d88+qfMmsSxj0/KdDgX3/XXo7XsgY/RwiETANvKYPC/IBes6oc3WQaHKqw2Qbn0WafS9DjiEetkq0Su7K6phIltN+T+/EzRU0hTraUj4lAD/qi84yRkjftpFUU2EuBqUkU60E8Ps4BOwTgsLNLcDFCBfWKToHW6htYYsfvv9qmYw6w==" />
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
    <link href="image/sheet_blue.css" rel="stylesheet" type="text/css" /><link />
    <link href="image/sheet_form.css" rel="stylesheet" type="text/css" /><link />






    
   <div id="ctl00_head_clock" style="background-image:url('images/5Clock.jpg') ;   background-repeat:no-repeat;  height:132px; width:126px;">
    
                 </div>
                  

        <table style="width: 100%">
            <tr>
    
                <td style="width: 436px" align="left">
                    &nbsp;</td>
                <td>
                    &nbsp;</td>
            </tr>
            <tr>
                <td style="width: 436px" align="right">
                    Country:</td>
                <td>
                            <select name="ctl00$head$DropDownList_Country" id="ctl00_head_DropDownList_Country" class="dropbox">
	<option selected="selected" value="1">Albania</option>
	<option value="2">Algeria</option>
	<option value="3">Andorra</option>
	<option value="4">Angola</option>
	<option value="5">Anguilla</option>
	<option value="6">Antigua and Barbuda</option>
	<option value="7">Argentina</option>
	<option value="8">Armenia</option>
	<option value="9">Aruba</option>
	<option value="12">Australia</option>
	<option value="10">Austria</option>
	<option value="11">Azerbaijan</option>
	<option value="13">Bahamas</option>
	<option value="14">Bahrain</option>
	<option value="15">Bangladesh</option>
	<option value="16">Barbados</option>
	<option value="17">Belarus</option>
	<option value="18">Belgium</option>
	<option value="19">Belize</option>
	<option value="20">Benin</option>
	<option value="21">Bermuda</option>
	<option value="22">Bhutan</option>
	<option value="23">Bolivia</option>
	<option value="24">Bosnia</option>
	<option value="25">Botswana</option>
	<option value="26">Brazil</option>
	<option value="27">Brunei</option>
	<option value="28">Bulgaria</option>
	<option value="29">Burkina Faso</option>
	<option value="30">Burundi</option>
	<option value="31">Cambodia</option>
	<option value="32">Cameroon</option>
	<option value="33">Canada</option>
	<option value="34">Cape Verde Islands</option>
	<option value="35">Cayman Islands</option>
	<option value="36">Central Africa Republic</option>
	<option value="37">Chad</option>
	<option value="38">Chile</option>
	<option value="39">China</option>
	<option value="40">Columbia</option>
	<option value="41">Comoros Island</option>
	<option value="42">Congo</option>
	<option value="43">Cook Islands</option>
	<option value="44">Costa Rica</option>
	<option value="45">Croatia</option>
	<option value="46">Cuba</option>
	<option value="47">Cyprus</option>
	<option value="48">Czech Republic</option>
	<option value="49">Democratic Republic of Congo (Zaire)</option>
	<option value="50">Denmark</option>
	<option value="51">Diego Garcia</option>
	<option value="52">Djibouti</option>
	<option value="53">Dominica Islands</option>
	<option value="54">Dominican Republic</option>
	<option value="55">Ecuador</option>
	<option value="56">Egypt</option>
	<option value="57">El Salvador</option>
	<option value="58">Equatorial Guinea</option>
	<option value="59">Eritrea</option>
	<option value="60">Estonia</option>
	<option value="61">Ethiopia</option>
	<option value="62">Falkland Islands</option>
	<option value="63">Fiji Islands</option>
	<option value="64">Finland</option>
	<option value="65">France</option>
	<option value="66">French Guiana&#160;</option>
	<option value="67">French Polynesia</option>
	<option value="68">Gabon</option>
	<option value="69">Georgia</option>
	<option value="70">Germany</option>
	<option value="71">Ghana</option>
	<option value="72">Gibraltar</option>
	<option value="73">Greece</option>
	<option value="74">Greenland</option>
	<option value="75">Grenada</option>
	<option value="76">Guadeloupe</option>
	<option value="77">Guam</option>
	<option value="78">Guatemala</option>
	<option value="79">Guinea Bissau</option>
	<option value="80">Guyana</option>
	<option value="81">Haiti</option>
	<option value="82">Honduras</option>
	<option value="83">Hong Kong</option>
	<option value="84">Hungary</option>
	<option value="85">Iceland</option>
	<option value="86">India</option>
	<option value="87">Indonesia</option>
	<option value="88">Iran</option>
	<option value="89">Iraq</option>
	<option value="90">Ireland</option>
	<option value="91">Israel</option>
	<option value="92">Italy</option>
	<option value="93">Jamaica</option>
	<option value="94">Japan</option>
	<option value="95">Jordan</option>
	<option value="96">Kazakhstan</option>
	<option value="97">Kenya</option>
	<option value="98">Kiribati</option>
	<option value="99">Korea, North</option>
	<option value="100">Korea, South</option>
	<option value="101">Kuwait</option>
	<option value="102">Kyrgyzstan</option>
	<option value="103">Laos</option>
	<option value="104">latvia</option>
	<option value="105">Lebanon</option>
	<option value="106">Lesotho</option>
	<option value="107">Liberia</option>
	<option value="108">Libya</option>
	<option value="109">Liechtenstein</option>
	<option value="110">Lithuania</option>
	<option value="111">Luxembourg</option>
	<option value="112">Macau</option>
	<option value="113">Macedonia (Fyrom)</option>
	<option value="114">Madagascar</option>
	<option value="115">Malawi</option>
	<option value="116">Malaysia</option>
	<option value="117">Maldives Republic</option>
	<option value="118">Mali</option>
	<option value="119">Malta</option>
	<option value="120">Mariana Islands</option>
	<option value="121">Marshall Islands</option>
	<option value="122">Martinique</option>
	<option value="123">Mauritius</option>
	<option value="124">Mayotte Islands</option>
	<option value="125">Mexico</option>
	<option value="126">Micronesia</option>
	<option value="127">Moldova</option>
	<option value="128">Monaco</option>
	<option value="129">Mongolia</option>
	<option value="130">Montserrat</option>
	<option value="131">Morocco</option>
	<option value="132">Mozambique</option>
	<option value="133">Myanmar (Burma)</option>
	<option value="214">Namibia</option>
	<option value="134">Nauru</option>
	<option value="135">Nepal</option>
	<option value="136">Netherlands</option>
	<option value="137">Netherlands Antilles</option>
	<option value="138">New Caledonia</option>
	<option value="139">New Zealand</option>
	<option value="140">Nicaragua</option>
	<option value="141">Niger</option>
	<option value="142">Nigeria</option>
	<option value="143">Niue Island</option>
	<option value="144">Norfolk Island</option>
	<option value="145">Norway</option>
	<option value="146">Oman</option>
	<option value="147">Pakistan</option>
	<option value="148">Palau</option>
	<option value="149">Palestine</option>
	<option value="150">Panama</option>
	<option value="151">Papua New Guinea</option>
	<option value="152">Paraguay</option>
	<option value="153">Peru</option>
	<option value="154">Philippines</option>
	<option value="155">Poland</option>
	<option value="156">Portugal</option>
	<option value="157">Puerto Rico</option>
	<option value="158">Qatar</option>
	<option value="159">Reunion Island</option>
	<option value="160">Romania</option>
	<option value="161">Russia</option>
	<option value="162">Rwanda</option>
	<option value="163">Samoa (American)</option>
	<option value="164">Samoa (Western)</option>
	<option value="165">San Marino</option>
	<option value="166">Saudi Arabia</option>
	<option value="167">Senegal</option>
	<option value="168">Serbia</option>
	<option value="169">Seychelles</option>
	<option value="170">Sierra Leone</option>
	<option value="171">Singapore</option>
	<option value="172">Slovak Republic</option>
	<option value="173">Slovenia</option>
	<option value="174">Solomon Islands</option>
	<option value="175">Somalia</option>
	<option value="176">South Africa</option>
	<option value="177">Spain</option>
	<option value="178">Sri Lanka</option>
	<option value="179">St Helena</option>
	<option value="180">St Kitts &amp; Nevia</option>
	<option value="181">St Lucia</option>
	<option value="182">Sudan</option>
	<option value="183">Surinam</option>
	<option value="184">Swaziland</option>
	<option value="185">Sweden</option>
	<option value="186">Switzerland</option>
	<option value="187">Syria</option>
	<option value="188">Taiwan</option>
	<option value="189">Tajikistan</option>
	<option value="190">Tanzania</option>
	<option value="191">Thailand</option>
	<option value="192">Togo</option>
	<option value="193">Tonga</option>
	<option value="194">Trinidad &amp; Tobago</option>
	<option value="195">Tunisia</option>
	<option value="196">Turkey</option>
	<option value="197">Turkmenistan</option>
	<option value="198">Turks &amp; Caicos Islands</option>
	<option value="199">Tuvalu</option>
	<option value="200">Uganda</option>
	<option value="201">Ukraine</option>
	<option value="202">United Arab Emirates</option>
	<option value="203">United Kingdom</option>
	<option value="206">UNITED STATES</option>
	<option value="204">Uruguay</option>
	<option value="205">Uzbekistan</option>
	<option value="207">Vanuatu</option>
	<option value="208">Venezuela</option>
	<option value="209">Vietnam</option>
	<option value="210">Wallis &amp; Futuna Islands</option>
	<option value="211">Yemen Arab Republic</option>
	<option value="212">Zambia</option>
	<option value="213">Zimbabwe</option>

</select>
                </td>
            </tr>
            <tr>
                <td style="width: 436px" align="right">
                    State:</td>
                <td>
               
                            <select name="ctl00$head$DropDownList_State" id="ctl00_head_DropDownList_State" class="dropbox">

</select>
               
                </td>
            </tr>
            <tr>
                <td style="width: 436px" align="right">
                    City :</td>
                <td>
              
                            <select name="ctl00$head$DropDownList_City" id="ctl00_head_DropDownList_City" class="dropbox">

</select>
              
                </td>
            </tr>
            <tr>
                <td style="width: 436px" align="right">
                    Current
                    Time in                     <span id="ctl00_head_Label_Selected">Label</span>
                    :</td>
                <td>
                            <span id="ctl00_head_Label2">Label</span>
                        </td>
            </tr>
            <tr>
                <td style="width: 436px">
                    &nbsp;</td>
                <td>
                    &nbsp;</td>
            </tr>
            <tr>
                <td colspan="2">
    <div>
	<table class="Grid_1" cellspacing="0" rules="all" border="1" id="ctl00_head_GridView1">
		<tr>
			<th scope="col">&nbsp;</th><th scope="col">Current Time</th>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl02_hlTitle" href="SelectedCityCurrentTime/algeria-barisal-25.aspx">Algeria--Barisal</a>                 
                 </td><td>Thursday, January 13, 2011 9:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl03_hlTitle" href="SelectedCityCurrentTime/algeria-chittagong-26.aspx">Algeria--Chittagong</a>                 
                 </td><td>Thursday, January 13, 2011 9:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl04_hlTitle" href="SelectedCityCurrentTime/algeria-dhakaa-27.aspx">Algeria--Dhakaa</a>                 
                 </td><td>Thursday, January 13, 2011 9:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl05_hlTitle" href="SelectedCityCurrentTime/argentina-cotonou-3.aspx">Argentina--Cotonou</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl06_hlTitle" href="SelectedCityCurrentTime/argentina-porto-novo-6.aspx">Argentina--Porto Novo</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl07_hlTitle" href="SelectedCityCurrentTime/australia-gaborone-7.aspx">Australia--Gaborone</a>                 
                 </td><td>Thursday, January 13, 2011 5:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl08_hlTitle" href="SelectedCityCurrentTime/barbados-ouagadougou-8.aspx">Barbados--Ouagadougou</a>                 
                 </td><td>Thursday, January 13, 2011 3:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl09_hlTitle" href="SelectedCityCurrentTime/belarus-bujumbura-9.aspx">Belarus--Bujumbura</a>                 
                 </td><td>Thursday, January 13, 2011 5:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl10_hlTitle" href="SelectedCityCurrentTime/belize-yaounde-10.aspx">Belize--Yaounde</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl11_hlTitle" href="SelectedCityCurrentTime/benin-british-columbia-calgary-4.aspx">Benin-British Columbia-Calgary</a>                 
                 </td><td>Thursday, January 13, 2011 9:15:28 AM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl12_hlTitle" href="SelectedCityCurrentTime/benin-british-columbia-edmonton-5.aspx">Benin-British Columbia-Edmonton</a>                 
                 </td><td>Thursday, January 13, 2011 9:15:28 AM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl13_hlTitle" href="SelectedCityCurrentTime/cameroon-tirane-32.aspx">Cameroon--Tirane</a>                 
                 </td><td>Thursday, January 13, 2011 5:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl14_hlTitle" href="SelectedCityCurrentTime/canada-algiers-1.aspx">Canada--Algiers</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl15_hlTitle" href="SelectedCityCurrentTime/cayman-islands-luanda-2.aspx">Cayman Islands--Luanda</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl16_hlTitle" href="SelectedCityCurrentTime/costa-rica-alabama-new-south-wales-28.aspx">Costa Rica-Alabama-New South Wales</a>                 
                 </td><td>Friday, January 14, 2011 1:15:28 AM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl17_hlTitle" href="SelectedCityCurrentTime/costa-rica-perth-victoria-29.aspx">Costa Rica-Perth-Victoria</a>                 
                 </td><td>Friday, January 14, 2011 1:15:28 AM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl18_hlTitle" href="SelectedCityCurrentTime/djibouti-praia-11.aspx">Djibouti--Praia</a>                 
                 </td><td>Thursday, January 13, 2011 2:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl19_hlTitle" href="SelectedCityCurrentTime/dominican-republic-bangui-12.aspx">Dominican Republic--Bangui</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl20_hlTitle" href="SelectedCityCurrentTime/ecuador-ndjamena-13.aspx">Ecuador--Ndjamena</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl21_hlTitle" href="SelectedCityCurrentTime/el-salvador-beijing-33.aspx">El Salvador--Beijing</a>                 
                 </td><td>Thursday, January 13, 2011 11:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl22_hlTitle" href="SelectedCityCurrentTime/eritrea-moroni-17.aspx">Eritrea--Moroni</a>                 
                 </td><td>Thursday, January 13, 2011 6:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl23_hlTitle" href="SelectedCityCurrentTime/estonia-brazzaville-18.aspx">Estonia--Brazzaville</a>                 
                 </td><td>Thursday, January 13, 2011 4:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl24_hlTitle" href="SelectedCityCurrentTime/latvia-chandighar-14.aspx">latvia--ChandiGhar</a>                 
                 </td><td>Thursday, January 13, 2011 8:45:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl25_hlTitle" href="SelectedCityCurrentTime/latvia-hyderabad-16.aspx">latvia--Hyderabad</a>                 
                 </td><td>Thursday, January 13, 2011 8:45:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl26_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-balochistan-peshawar-15.aspx">Saudi Arabia-Balochistan-Peshawar</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl27_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-faisalabad-19.aspx">Saudi Arabia--Faisalabad</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl28_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-islamabad-20.aspx">Saudi Arabia--Islamabad</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl29_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-khyber-paktonkhwah-karachi-21.aspx">Saudi Arabia-Khyber Paktonkhwah-Karachi</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl30_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-lahore-22.aspx">Saudi Arabia--Lahore</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr><tr class="GridAltItem">
			<td>        
                <a id="ctl00_head_GridView1_ctl31_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-rawalpindi-23.aspx">Saudi Arabia--Rawalpindi</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr><tr>
			<td>        
                <a id="ctl00_head_GridView1_ctl32_hlTitle" href="SelectedCityCurrentTime/saudi-arabia-sialkot-24.aspx">Saudi Arabia--Sialkot</a>                 
                 </td><td>Thursday, January 13, 2011 8:15:28 PM</td>
		</tr>
	</table>
</div>
                </td>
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
