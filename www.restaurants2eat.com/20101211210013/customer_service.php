<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">

<HEAD>

<SCRIPT LANGUAGE="JavaScript1.1">
<!-- Original:  Martin Webb (martin@irt.org) -->

<!-- This script and many more are available free online at -->
<!-- The JavaScript Source!! http://javascript.internet.com -->

document.onselectstart=new Function('return false');
function dMDown(e) {return false;}
function dOClick() {return true;}
document.onmousedown=dMDown;
document.onclick=dOClick;


<!-- Begin
function right(e) {
if (navigator.appName == 'Netscape' &&
(e.which == 3 || e.which == 2))
return false;
else if (navigator.appName == 'Microsoft Internet Explorer' &&
(event.button == 2 || event.button == 3)) {
alert("Sorry, you do not have permission to right click.");
return false;
}
return true;
}

document.onmousedown=right;
document.onmouseup=right;
if (document.layers) window.captureEvents(Event.MOUSEDOWN);
if (document.layers) window.captureEvents(Event.MOUSEUP);
window.onmousedown=right;
window.onmouseup=right;
//  End -->
</script>
</HEAD>




  <!------------------------------------------------------------>
  <!-- SECTION 2:                                             -->
  <!-- Replace everything (HTML, JavaScript, etc.) from here  -->
  <!-- until the beginning of SECTION 3 with the pieces of    -->
  <!-- the <HEAD> section that are needed for your site.      -->
  <!------------------------------------------------------------>
  <SCRIPT>
  // Note that this script is not related with the tree itself.
  // It is just used for this example.
  function getQueryString(index) {
    var paramExpressions;
    var param
    var val
    paramExpressions = window.location.search.substr(1).split("&");
    if (index < paramExpressions.length) {
      param = paramExpressions[index];
      if (param.length > 0) {
        return eval(unescape(param));
      }
    }
    return ""
  }
  </SCRIPT>


  <!------------------------------------------------------------>
  <!-- SECTION 3:                                             -->
  <!-- Code for browser detection. DO NOT REMOVE.             -->
  <!------------------------------------------------------------>
  <SCRIPT src="js/ua.js"></SCRIPT>

  <!-- Infrastructure code for the TreeView. DO NOT REMOVE.   -->
  <SCRIPT src="js/ftiens4.js"></SCRIPT>

  <!-- Scripts that define the tree. DO NOT REMOVE.           -->
  <SCRIPT src="js/demoFramelessNodes.js"></SCRIPT>


<link rel="stylesheet" type="text/css"  href="css/res.css">

</head>

<body>
<div class="content">






<table border="0" width="900" cellspacing="0" cellpadding="0"   valign="top" >

<tr height="78" >
    <TD align="left" width="100" ><img src="http://www.restaurants2eat.com/images/res_banner.gif" border="0">
    </TD>
    <td valign="top" align="left">
    	<table border="0">

    	<tr>
    	<td class="topmenu"> <a href="http://www.restaurants2eat.com/home.php">Home</a>| <a href="http://www.restaurants2eat.com/aboutus.php"> About Us </a>| <a href="http://www.restaurants2eat.com/applyforjobs.php">Jobs</a> | <a href="http://www.restaurants2eat.com/customer_service.php">Customer Service </a>| <a href="http://www.restaurants2eat.com/advertise.php">Advertise </a>| <a href="">Affiliates</a> | <a href="">Restaurant Partners </a>| <a href="">Privacy Policy</a> | <a href=""> Site Map</a>
							</td>
    	</tr>
			<tr>

<td class="green">
						<table width="100%" cellpadding="0" cellspacing="0" border="0">
							<tr>

								<td class="label lt">
								Search for</td>
								<td>
								<input type="text" name="search" value= >
								</td>
								<td class="label">in</td>
								<td class="field" height="20" >
								<select style="font-size:16px" name="location">
								<option value="Chennai"  >Chennai</option>
								<option value="Mumbai" >Mumbai</option>
								<option value="Ahmedabad" >Ahmedabad</option>
								<option value="Hyderabad" >Hyderabad</option>
								<option value="Pune" >Pune</option>
								<option value="Kolkata" >Kolkata</option>
								<option value="Delhi" >Delhi</option>
								</select>
								</td>
								<td><input  type="submit" value="Search" onClick="changeLocation();"></td>
								<td class="bulb"><a href="/search/search-tips.html#tips" title=""><span></span></a></td>
							</tr>
							<tr>
								<td class="lb"></td>
								<td class="eg">e.g. Restaurant, Bars, Nightclubs</td>
								<td></td>
								<td class="eg">
                &nbsp;

								</td>
								<td></td>
								<td class="rb"></td>
							</tr>
						</table>
					</td>
					<input type="submit" style="width:1px;height:10px;position:absolute;z-index:-10"/>
				</form>
			</tr>
		</table>



			</td>

			</tr></table>

    </td>

</tr>



</table>
<table border="0"  cellspacing="0" cellpadding="0"   valign="top" >

<tr height="50" >
<td height="25" >
&nbsp;&nbsp;
</td>
</tr>

<tr height="25" >
<td height="25" >
<img src="/images/customer-satisfaction.jpg">
</td>

<td   class="bodytdcol1">

Restaurants2eat.com is  committed to providing best service  we can to make sure your experience with Restaurant2eat.com is nothing short of completely satisfying.

<p>That's why our customer service professionals are available to answer your questions. You can  e-mail us and we will get back to you as soon as possible. Usually within one business day.
<p>
e-mail us at <b><a href="mailto:contactus@restaurants2eat.com">contactus@restaurants2eat.com</a><b>

<p>
Call us at <b>001-9840072418<b>



</td>
</tr>

</table>

</div>