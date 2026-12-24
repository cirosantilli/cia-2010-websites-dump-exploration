<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">

<HEAD>

<title>Restaurants2eat.com - Restaurants In Chennai</title>
<meta name="robots" content="index, follow" />
<META name="title" content="Restaurants In Chennai">
<META name="description" content="An organized ,collection and review of restaurants in chennai.">
<META NAME="keywords" content="restaurant2eat.com,nice restaurants in chennai,review of restaurants in chennai, good  restaurants in chennai, tasty restaurants in chennai,meals, food, cuisine, restaurant, menu, dining, reservations, recipes, catering, vegetarian, barbecue, american, spanish, chinese, german, thai, japanese, indian, italian, french, greek, mexican, chef, bars, pubs, breakfast, brunch, lunch, dinner, bakery, buffet, deli, pizza, hamburger, bagels, catering, banquet">

<meta name="verify-v1" content="Rql86MJXXAbyQJKLeiS+UlzQsQPC0FxDJZxqb4Dhtso=" />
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

function changeLocation()
{

	var selectedItem = document.main_frm.location.selectedIndex;
	var selectedValue = document.main_frm.location.options[selectedItem].value;
	if(selectedValue == "Chennai")
	{
	 document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-chennai.php";


	}else if(selectedValue =="Mumbai")
	{

	document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-mumbai.php";

	}
	else if(selectedValue =="Ahmedabad")
		{
	document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-ahmedabad.php";

	}
	else if(selectedValue == "Hyderabad")
		{
		document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-hyderabad.php";

	}
	else if(selectedValue =="Pune")
		{
		document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-pune.php";

	}
	else if(selectedValue =="Kolkata")
		{
			document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-kolkata.php";


	}else if(selectedValue =="Delhi")
		{
				document.main_frm.action="http://www.restaurants2eat.com/restaurants-in-delhi.php";

	}


	document.main_frm.submit;

}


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
<form name="main_frm" method="post">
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

<table border="0" width="900" cellspacing="0" cellpadding="0"   valign="top" >
<tr height="25" >

<td width="875" colspan="3" class="firstmenu">



</td></tr>

</table>

<form name="signupform" action="sendemail.php" method="post">
	<table width="770" border="0" cellspacing="0" cellpadding="0" bgcolor="#1E5EA5">
	<!-- Start Header -->
		<tr>
		<td colspan="2" bgcolor="#1E5EA5" class="txt_wbd" valign="top"  align="center">
		<h4><font color="#FFFFFF">Contact Us to Advertise with US</font><h2>

		</td>
		</tr>
		<tr>
		<td bgcolor="#1E5EA5" nowrap height="5"><spacer type="vertical" height="10"></td>
		</tr>
	</table>

	<table cellpadding="0" cellspacing="0" border="0" height="500" width="760" summary="">
		<tr>
			<td width="760" nowrap align="left" valign="top">
			<table cellpadding="0" cellspacing="0" border="0" width="760" summary="">
			<tr>
			<td  width="1" nowrap><spacer type="block" width="1"></td>
			<td width="760" nowrap>
				<table cellpadding="0" cellspacing="0" border="0" width="760">
				<tr>
				<td height="35" colspan="3"><h4>Contact Us!!!</h1>
				<br>
				<br>
		email us at <a href="mailto:contactus@restaurants2eat.com">contactus@restaurants2eat.com</a>
				</td>
				</tr>
				<tr>
				<td colspan="3" nowrap height="25"><spacer type="vertical" height="15"></td>
				</tr>
				<tr>
				<td  align="right" width="200" class="txt_bluebd"><span class="txt_rd">*</span>&nbsp; Name:</td>
				<td nowrap width="10"><spacer type="horizontal" width="10"></td>
				<td align="left" width="560"><input class="txt_bluebd" type=text name="name" value="" size="30" maxlength="50" id="fname"></td>
				</tr>

				<tr height="10">
				<td colspan="3" nowrap height="5"><spacer type="vertical" height="5"></td>
				</tr>
				<tr>
				<td align="right" width="200" class="txt_bluebd"><span class="txt_rd">*</span>&nbsp;Company:</td>
				<td nowrap width="10"><spacer type="horizontal" width="10"></td>
				<td align="left" width="560" class=""><input class="txt_bluebd" type=text name="company" value="" size="30" maxlength="50"></td>
				</tr>


				<tr height="10">
				<td colspan="3" nowrap height="5"><spacer type="vertical" height="5"></td>
				</tr>
				<tr>
				<td align="right" width="200" class="txt_bluebd"><span class="txt_rd">*</span>&nbsp;Phone Number:</td>
				<td nowrap width="10"><spacer type="horizontal" width="10"></td>
				<td align="left" width="560" class=""><input class="txt_bluebd" type=text name="pnumber" value="" size="30" maxlength="50" ></td>
				</tr>

				<tr height="10">
				<td colspan="3" nowrap height="5"><spacer type="vertical" height="5"></td>
				</tr>
				<tr>
				<td align="right" width="200" class="txt_bluebd"><span class="txt_rd">*</span>&nbsp;Email Address:</td>
				<td nowrap width="10"><spacer type="horizontal" width="10"></td>
				<td align="left" width="560" class=""><input class="txt_bluebd" type=text name="emailid" value="" size="30" maxlength="50"></td>
				</tr>

				<tr height="10">
				<td colspan="3" nowrap height="5"><spacer type="vertical" height="5"></td>
				</tr>
				<tr>
				<td align="right" width="200" class="txt_bluebd"><span class="txt_rd">*</span>&nbsp;Subject:</td>
				<td nowrap width="10"><spacer type="horizontal" width="10"></td>
				<td align="left" width="560" class=""><input class="txt_bluebd" type=text name="subject" value="" size="40" maxlength="50"></td>
				</tr>


				<tr height="10">
				<td colspan="3" nowrap height="5"><spacer type="vertical" height="5"></td>
				</tr>
				<tr>
				<td align="right" width="200" class="txt_bluebd"><span class="txt_rd">*</span>&nbsp;Message:</td>
				<td nowrap width="10"><spacer type="horizontal" width="10"></td>
				<td align="left" width="560" class="">
				<textarea class="txt_bluebd" name="message" rows="10" cols="50">
				</textarea></td>
				</tr>

	 			<tr height="10">
				<td colspan="3" nowrap height="5"><spacer type="vertical" height="5"></td>
				</tr>
				<tr>
				<table cellpadding="0" cellspacing="0" border="0">
					<tr>
						<td nowrap width="230"><spacer type="horizontal"></td>
						<td nowrap align="center">
						<input type="submit" name="submit" value= "Submit Info">
						</td>
					</tr>
				</table>
				</tr>

			</td>
			</tr>
			</table>
			</td>
	   </tr>
   </table>
    </td>
     </tr>
   </table>
</form>
	<!-- End Footer -->
</body>
</html>