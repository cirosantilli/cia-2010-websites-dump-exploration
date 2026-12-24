<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">

<HEAD>

<title>Restaurants2eat.com - Restaurants In Chennai</title>
<meta name="robots" content="index, follow" />
<META name="title" content="Restaurants In Chennai">
<META name="description" content="An organized ,collection and review of restaurants in chennai.">
<META NAME="keywords" content="restaurant2eat.com,nice restaurants in chennai,review of restaurants in chennai, good  restaurants in chennai, tasty restaurants in chennai,meals, food, cuisine, restaurant, menu, dining, reservations, recipes, catering, vegetarian, barbecue, american, spanish, chinese, german, thai, japanese, indian, italian, french, greek, mexican, chef, bars, pubs, breakfast, brunch, lunch, dinner, bakery, buffet, deli, pizza, hamburger, bagels, catering, banquet">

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


<div class="menu">

<ul>
<li><a href="" title="Restaurants In Andhra Pradesh">&nbsp;Andhra Pradesh<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a>

<!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="" title="Restaurants In Chittoor">Chittoor</a></li>
	<li><a href="" title="Restaurants In Elamanchili">Elamanchili</a></li>
	<li><a href="" title="Restaurants In Guntur">Guntur</a></li>
	<li><a href="" title="Restaurants In Hyderabad">Hyderabad</a></li>
	<li><a  href="" title="Restaurants In Kakinada">Kakinada<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="" title="Restaurants In Nellore">Nellore</a></li>
			<li><a href="" title="Restaurants In Secunderabad">Secunderabad</a></li>
			<li><a href="#nogo">FLYOUT third level<!--[if IE 7]><!--></a><!--<![endif]-->
			<!--[if lte IE 6]><table><tr><td><![endif]-->
				<ul>
					<li><a href="#nogo">Third level-1</a></li>
					<li><a href="#nogo">Third level-2</a></li>
					<li><a href="#nogo">Third level-3</a></li>
					<li><a href="#nogo">Third level-4</a></li>
				</ul>
			<!--[if lte IE 6]></td></tr></table></a><![endif]-->
			</li>
			<li><a href="../menu/hover_click.html" title="Restaurants In Tirumala">Tirumala</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	<li><a href="" title="Restaurants In Tirupati">Tirupati</a></li>
	<li><a href="../menu/old_master.html" title="Restaurants In Vijayawada">Vijayawada</a></li>
	<li><a href="../menu/bodies.html" title="Restaurants In Visakhapatnam">Visakhapatnam</a></li>
	<li><a href="../menu/fade_scroll.html" title="Restaurants In Warangal">Warangal</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../boxes/index.html" title="Restaurants In Arunachal Pradesh"> &nbsp;Arunachal Pradesh<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="spies.html" title="Restaurants In Itanagar">Itanagar</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../mozilla/index.html" title="Restaurants In Assam">&nbsp;Assam<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../mozilla/dropdown.html" title="Restaurants In Balipara">Balipara</a></li>
	<li><a href="../mozilla/cascade.html" title="Restaurants In Gauhati">Gauhati</a></li>
	<li><a href="../mozilla/content.html" title="Restaurants In Tezpur">Tezpur:</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../ie/index.html" title="Restaurants In Bihar">&nbsp;Bihar<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../ie/exampleone.html" title="Restaurants In Bodh Gaya">Bodh Gaya</a></li>
	<li><a href="../ie/weft.html" title="Restaurants In Patna">Patna</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../opacity/index.html" title="Restaurants In Chhattisgarh">&nbsp;Chhattisgarh<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Bhilai">Bhilai</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Raipur">Raipur</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Hover/click with no active/focus borders">HOVER/CLICK<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>



<li><a href="../opacity/index.html" title="Restaurants In Delhi">&nbsp;Delhi<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="colour wheel">a colour wheel using opaque colours</a></li>
	<li><a href="../opacity/picturemenu.html" title="a menu using opacity">a menu using opacity</a></li>
	<li><a href="../opacity/png.html" title="partial opacity">partial opacity</a></li>
	<li><a href="../opacity/png2.html" title="partial opacity II">partial opacity II</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Hover/click with no active/focus borders">HOVER/CLICK<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>


<li><a href="../opacity/index.html" title="Restaurants In Goa">&nbsp;Goa<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Arpora">Arpora</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Bicholim">Bicholim</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Mardol">Mardol</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Margao">Margao</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Panaji">Panaji<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	<li><a href="../opacity/png2.html" title="Restaurants In Ponda">Ponda</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Gujarat">&nbsp;Gujarat<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Ahmedabad">Ahmedabad</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Anand">Anand</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Ankleshwar">Ankleshwar</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Bharuch">Bharuch</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Bhavnagar">Bhavnagar<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	<li><a href="../opacity/colours.html" title="Restaurants In Bhuj-Rudramata">Bhuj-Rudramata</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Gandhinagar">Gandhinagar</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Jamnagar">Jamnagar</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Kapadvanj">Kapadvanj</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Morbi">Morbi</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Nadiad">Nadiad</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Navsari">Navsari</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Porbandar">Porbandar</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Rajkot">Rajkot</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Rajpipla">Rajpipla</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Surat">Surat</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Surendranagar">Surendranagar</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Vadodara(Baroda)">Vadodara</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Valsad">Valsad</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Haryana">&nbsp;Haryana<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Ambala">Ambala</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Ballabgarh">Ballabgarh</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Faridabad">Faridabad</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Gurgaon">Gurgaon</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Hisar">Hisar<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Karnal">Karnal</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Kassar	">Kassar</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Panchkula">Panchkula</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Panipat">Panipat</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Sirsa	">Sirsa</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Sonepat">Sonepat</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Yamunanagar">Yamunanagar</a></li>

	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Himachal Pradesh">&nbsp;Himachal Pradesh<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Dharamsala">Dharamsala</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Kullu">Kullu</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Manali">Manali</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Sanawar">Sanawar</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Shimla">Shimla<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	<li><a href="../opacity/png.html" title="Restaurants In Solan">Solan</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Jammu Kashmir">&nbsp;Jammu Kashmir<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Srinagar">Srinagar</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Jharkhand">&nbsp;Jharkhand<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="colour wheel">a colour wheel using opaque colours</a></li>
	<li><a href="../opacity/picturemenu.html" title="a menu using opacity">a menu using opacity</a></li>
	<li><a href="../opacity/png.html" title="partial opacity">partial opacity</a></li>
	<li><a href="../opacity/png2.html" title="partial opacity II">partial opacity II</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Hover/click with no active/focus borders">HOVER/CLICK<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>


<li><a href="../opacity/index.html" title="Restaurants In Kerala">&nbsp;Kerala&nbsp;<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Alleppey">Alleppey</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Aryankavu">Aryankavu</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Calicut(Kozhikode)">Calicut</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Cannanore">Cannanore</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Changanacherry">Changanacherry</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Chengannur">Chengannur</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Cherthala">Cherthala</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Cochin(Kochi)">Cochin(Kochi)</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Ernakulam">Ernakulam</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Guruvayur">Guruvayur</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Kaladi">Kaladi</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Kalpetta">Kalpetta</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Kannur">Kannur</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Kollam">Kollam</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In "Kootanad>Kootanad</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Kothamangalam">Kothamangalam</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Kottakkal">Kottakkal</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Kottayam">Kottayam</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Manjeri">Manjeri</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Munnar">Munnar</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Pattambi">Pattambi</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Perumbavoor">Perumbavoor</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Thalassery(Tellicherry)">Thalassery</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Thekkadi">Thekkadi</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Thiruvalla">Thiruvalla</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Thiruvananthapuram(Trivandrum)">Thiruvananthapuram</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Thrissur">Thrissur</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Tirur">Tirur</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Trichur">Trichur</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

</ul>

</div>

</td>
</tr>
<tr height="25">

<td width="900" colspan="3" class="secondmenu">
<div class="menu">
<ul>

<li><a href="" title="Restaurants In MadhyaPradesh">&nbsp;MadhyaPradesh<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="" title="Restaurants In Bhopal">Bhopal</a></li>
	<li><a href="../menu/embed.html" title="Restaurants In Chhatarpur">Chhatarpur</a></li>
	<li><a href="../menu/form.html" title="Restaurants In Dewas">Dewas</a></li>
	<li><a href="../menu/nodots.html" title="Restaurants In Gwalior">Gwalior</a></li>
	<li><a  href="../menu/hover_click.html" title="Restaurants In Indore">Indore<!--[if IE
	7]><!--></a><!--<![endif]-->
	<li><a href="../menu/form.html" title="Restaurants In Jabalpur">Jabalpur</a></li>
	<li><a href="../menu/nodots.html" title="Restaurants In Khajuraho">Khajuraho</a></li>
	<li><a href="../menu/hover_click.html" title="Restaurants In Satna">Satna</a></li>
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="#nogo">FLYOUT third level<!--[if IE 7]><!--></a><!--<![endif]-->
			<!--[if lte IE 6]><table><tr><td><![endif]-->
				<ul>
					<li><a href="#nogo">Third level-1</a></li>
					<li><a href="#nogo">Third level-2</a></li>
					<li><a href="#nogo">Third level-3</a></li>
					<li><a href="#nogo">Third level-4</a></li>
				</ul>
			<!--[if lte IE 6]></td></tr></table></a><![endif]-->
			</li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	<li><a href="../menu/shadow_boxing.html" title="Restaurants In Sidhi">Sidhi</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../boxes/index.html " title="Restaurants In Maharashtra">Maharashtra<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="spies.html" title="Restaurants In Ahmednagar">Ahmednagar</a></li>
	<li><a href="vertical.html" title="Restaurants In Akola">Akola</a></li>
	<li><a href="expand.html" title="Restaurants In Alibag">Alibag</a></li>
	<li><a href="enlarge.html" title="Restaurants In Amravati">Amravati</a></li>
	<li><a href="cross.html" title="Restaurants In Aurangabad">Aurangabad</a></li>
	<li><a href="jigsaw.html" title="Restaurants In Badlapur">Badlapur</a></li>
	<li><a href="circles.html" title="Restaurants In Igatpuri">Igatpuri</a></li>
	<li><a href="cross.html" title="Restaurants In Kalyan">Kalyan</a></li>
	<li><a href="jigsaw.html" title="Restaurants In Kolhapur">Kolhapur</a></li>
	<li><a href="circles.html" title="Restaurants In Lonavala">Lonavala</a></li>
	<li><a href="cross.html" title="Restaurants In Matheran">Matheran</a></li>
	<li><a href="jigsaw.html" title="Restaurants In Mumbai(Bombay)">Mumbai</a></li>
	<li><a href="circles.html" title="Restaurants In Nagpur">Nagpur</a></li>
	<li><a href="cross.html" title="Restaurants In Nasik">Nasik</a></li>
	<li><a href="jigsaw.html" title="Restaurants In Panchgani">Panchgani</a></li>
	<li><a href="circles.html" title="Restaurants In Panvel">Panvel</a></li>
	<li><a href="cross.html" title="Restaurants In Pune">Pune</a></li>
	<li><a href="jigsaw.html" title="Restaurants In Ratnagiri">Ratnagiri</a></li>
	<li><a href="circles.html" title="Restaurants In Sangli">Sangli</a></li>
	<li><a href="cross.html" title="Restaurants In Satara">Satara</a></li>
	<li><a href="jigsaw.html" title="Restaurants In Solapur">Solapur</a></li>
	<li><a href="circles.html" title="Restaurants In Thane">Thane</a></li>
	<li><a href="circles.html" title="Restaurants In Ulhasnagar">Ulhasnagar</a></li>

	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../mozilla/index.html" title="Restaurants In Manipur">Manipur<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../mozilla/dropdown.html" title="Restaurants In Imphal">Imphal</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../ie/index.html" title="Restaurants In Mizoram">Mizoram<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../ie/exampleone.html" title="Restaurants In Aizawl">Aizawl</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../opacity/index.html" title="Restaurants In Nagaland">Nagaland<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="colour wheel">a colour wheel using opaque colours</a></li>
	<li><a href="../opacity/picturemenu.html" title="a menu using opacity">a menu using opacity</a></li>
	<li><a href="../opacity/png.html" title="partial opacity">partial opacity</a></li>
	<li><a href="../opacity/png2.html" title="partial opacity II">partial opacity II</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Hover/click with no active/focus borders">HOVER/CLICK<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Orissa">Orissa<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Bhawanipatna">Bhawanipatna</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Bhubaneswar">Bhubaneswar</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Brahmapur">Brahmapur</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Chandipur">Chandipur</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Cuttack">Cuttack<!--[if IE 7]><!--></a><!--<![endif]-->
	<li><a href="../opacity/png2.html" title="Restaurants In Puri">Puri</a></li>
	<!--[if lte IE 6]><table><tr><td><![endif]-->
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Pondicherry">Pondicherry<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Ariyankuppam">Ariyankuppam</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In KamarajNagar">KamarajNagar</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Karaikal">Karaikal</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Kurumbapet">Kurumbapet</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Muthialpet">Muthialpet<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>

	<li><a href="../opacity/png2.html" title="Restaurants In Ozhukarai">Ozhukarai</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Puducherry">Puducherry(city)</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Tirunallar">Tirunallar</a></li>

	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>


<li><a href="../opacity/index.html" title="Restaurants In Punjab">Punjab<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Amritsar">Amritsar</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In AnandpurSahib">AnandpurSahib</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Chandigarh">Chandigarh</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Gobindgarh">Gobindgarh</a></li>
	<li><a class="sub1" href="../menu/hover_click.html" title="Restaurants In Jalandhar">Jalandhar<!--[if IE 7]><!--></a><!--<![endif]-->
	<!--[if lte IE 6]><table><tr><td><![endif]-->
		<ul>
			<li><a href="../menu/form.html" title="Styling forms">styled form</a></li>
			<li><a href="../menu/nodots.html" title="Removing active/focus borders">removing active/focus borders</a></li>
			<li><a href="../menu/hover_click.html" title="Hover/click with no active/focus borders">hover/click</a></li>
		</ul>
	<!--[if lte IE 6]></td></tr></table></a><![endif]-->
	</li>

	<li><a href="../opacity/colours.html" title="Restaurants In Ludhiana">Ludhiana</a></li>
	<li><a href="../opacity/picturemenu.html" title="Restaurants In Nabha">Nabha</a></li>
	<li><a href="../opacity/png.html" title="Restaurants In Patiala">Patiala</a></li>
	<li><a href="../opacity/png2.html" title="Restaurants In Phagwara">Phagwara</a></li>

	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Rajasthan">Rajasthan<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Ajmer">Ajmer</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Alwar">Alwar</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Bharatpur">Bharatpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Bikaner">Bikaner</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Bundi">Bundi</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Dungarpur">Dungarpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Jaipur">Jaipur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Jaisalmer">Jaisalmer</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Jodhpur">Jodhpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Karauli">Karauli</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kishangarh">Kishangarh</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kota">Kota</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Nagaur">Nagaur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Nawalgarh">Nawalgarh</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Pilani">Pilani</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Pushkar">Pushkar</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In SawaiMadhopur">SawaiMadhopur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Udaipur">Udaipur</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In Sikkim">Sikkim<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Gangtok">Gangtok</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>

<li><a href="../opacity/index.html" title="Restaurants In TamilNadu">TamilNadu<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Auroville">Auroville</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Chennai">Chennai</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Coimbatore">Coimbatore</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Cuddalore">Cuddalore</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Dindigul">Dindigul</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Erode">Erode</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Hosur">Hosur</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Kanchipuram">Kanchipuram</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Kanyakumari">Kanyakumari</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Karur">Karur</a></li>
	<li><a href="http://www.restaurants2eat.com/restaurants-in-chennai.php" title="Restaurants In Kodaikanal">Kodaikanal</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Komarapalayam">Komarapalayam</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kovilpatti">Kovilpatti</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kumbakonam">Kumbakonam</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Lovedale">Lovedale</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Madurai">Madurai</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Mahabalipuram">Mahabalipuram</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Ooty">Ooty</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Rajapalayam">Rajapalayam</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Ramanathapuram">Ramanathapuram</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Salem">Salem</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Sivakasi">Sivakasi</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Thanjavur">Thanjavur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Tiruchirappalli">Tiruchirappalli</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Tirunelveli">Tirunelveli</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Tiruppur">Tiruppur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Tuticorin">Tuticorin</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Vellore">Vellore</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Virudunagar">Virudunagar</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Yercaud">Yercaud</a></li>


	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../opacity/index.html" title="Restaurants In Tripura">Tripura<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Agartala">Agartala</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../opacity/index.html" title="Restaurants In UttarPradesh">UttarPradesh<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Agra">Agra</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Aligarh">Aligarh</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Allahabad">Allahabad</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Amroha">Amroha</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Ayodhya">Ayodhya</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Bareilly">Bareilly</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Bijnor">Bijnor</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Chandausi">Chandausi</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Ghaziabad">Ghaziabad</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Gorakhpur">Gorakhpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In GreaterNoida">GreaterNoida</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kanpur">Kanpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Lucknow">Lucknow</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Mathura">Mathura</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Meerut">Meerut</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Moradabad">Moradabad</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Noida">Noida</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Saharanpur">Saharanpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Varanasi">Varanasi</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Vrindavan">Vrindavan</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../opacity/index.html" title="Restaurants In Uttarakhand">Uttarakhand<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Almora">Almora</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In DehraDun">DehraDun</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Haridwar">Haridwar</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kausani">Kausani</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kumaon">Kumaon</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Mussoorie">Mussoorie</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Nainital">Nainital</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Narendranagar">Narendranagar</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Rishikesh">Rishikesh</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Roorkee">Roorkee</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
<li><a href="../opacity/index.html" title="Restaurants In W.Bengal">W.Bengal<img border="0" src="http://www.restaurants2eat.com/images/bluebullet.png"><!--[if IE 7]><!--></a><!--<![endif]-->
<!--[if lte IE 6]><table><tr><td><![endif]-->
	<ul>
	<li><a href="../opacity/colours.html" title="Restaurants In Bhangar">Bhangar</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Chandannagore">Chandannagore</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Chinsurah">Chinsurah</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Darjiling">Darjiling</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Durgapur">Durgapur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Howrah">Howrah</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kalimpong">Kalimpong</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Kharagpur">Kharagpur</a></li>
	<li><a href="../opacity/colours.html" title="Restaurants In Calcutta">Calcutta</a></li>
	</ul>
<!--[if lte IE 6]></td></tr></table></a><![endif]-->
</li>
</ul>
</td></tr>
<tr>
	<td colspan="3">
		<table width="880" border="0" cellspacing ="0" cellpadding="0" height="27" align="center">
			<tr bgcolor="#EAD092">
				<td align="right">&nbsp;&nbsp;&nbsp;
				<b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Restaurants»</a>
				</td>
				<td><b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Bars, Nightclubs & Pubs» </a></td>
				<td><b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Bakeries»  </a></td>
				<td><b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Beverages» </a></td>
				<td><b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Catering Services»</a> </td>
				<td><b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Lounges Cafés» </a></td>
				<td><b><a href="http://www.restaurants2eat.com/chennai/food-dining/restaurants/restaurants-in-chennai.php">Chocolates & Ice-creams» </a></b></td>

			</tr>

		</table>

	</td>

</tr>

<tr>
<td  colspan="3" valign="center">

<form action="http://www.google.co.in/cse" id="cse-search-box">
  <div><b> <font color="red">Search for Restaurants and Others Here In Google Custom Search Engine</b></font>

    <input type="hidden" name="cx" value="partner-pub-3832012703505403:jidx27uamgv" />
    <input type="hidden" name="ie" value="ISO-8859-1" />
    <input type="text" name="q" size="31" />
    <input type="submit" name="sa" value="Search" />
  </div>
</form>
<script type="text/javascript" src="http://www.google.com/coop/cse/brand?form=cse-search-box&amp;lang=en"></script>


</td>



</tr>

<tr>

   <td colspan="3">

	<table width="880" border="0" cellspacing ="0" cellpadding="0" height="43" align="center">

		<tr bgcolor="#F88017" align="left" valign="bottom">
			<td align="left">
			<script>
			document.write('<div class="mainresources"><span><b><a href=""><font color="#fffff">India-Restaurants Catergories</font></a></b.</span></div>');
</script>

			</td>


		</tr>
	</table>
	</td>
</tr>


<tr>

	 <td width="15">
		&nbsp;
	</td>

	<td  height="50"  width="203" valign="left" align="left">
		<TABLE cellpadding="0" cellspacing="0" border="0" width="880">
		  <TR>
		   <TD width="210" valign="top">

		    <TABLE cellpadding="4" cellspacing="0" border="0" width="100%" bgcolor="#b4cfec">		     <TR>
		      <TD class="mainresourcesbk">

		        <TABLE cellspacing="0" cellpadding="2" border="0" width="100%">
		         <TR>
		          <TD >


		 <TABLE border=0><TR><TD><A  href="http://www.treemenu.net/" target=_blank></A></FONT></TD></TR></TABLE>

		 <SPAN class=TreeviewSpanArea>
		  <SCRIPT>initializeDocument()</SCRIPT>
		  <NOSCRIPT>
		   A tree for site navigation will open here if you enable JavaScript in your browser.
		  </NOSCRIPT>
		 </SPAN>


		 <!------------------------------------------------------------->
		 <!-- SECTION 7:                                              -->
		 <!-- And now we have the continuation of the body of the     -->
		 <!-- page, after the tree.  Replace this entire section with -->
		 <!-- your site's HTML.                                       -->
		 <!------------------------------------------------------------->
		          </TD>
		         </TR>
		        </TABLE>

		       </TD>
		      </TR>
		     </TABLE>

		    </TD>

		    <td valign="top" align="top" width="25">
		    &nbsp;
		    </td>

		    <TD bgcolor="white" valign="top">

		     <TABLE cellpadding="0" cellspacing="0" border="0" width="630">


  <TR >
		       <TD BGCOLOR="EFF7D9">

				<table border="1" cellpadding="0" cellspacing="0">
				<tr bgcolor="F88017" ><td ><A HREF=""><font color="#fffff"><b>Restaurants In India</b></font></a></td>
				<td ><A HREF=""><font color="#fffff" title="Restaurants Categories"><b>Restaurants Categories<b/></font></a></td>
				<td ><A HREF=""><font color="#fffff" title="Other Restaurants Website and links" ><b>Other Links<b/></font></a></td>
				</tr>

				<tr>
				<td valign="top" width="25%">
			   &nbsp;&nbsp;<A HREF="" title="Abu Restaurants">Abu Restaurants</A><BR>
			   &nbsp;
			   <A HREF="" title="Agra Restaurants">Agra Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Ahmedabad Restaurants">Ahmedabad Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Ahmednagar Restaurants">Ahmednagar Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Ajmer Restaurants">Ajmer Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Allahabad Restaurants" >Allahabad Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Ambala Restaurants">Ambala Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Aurangabad Restaurants">Aurangabad Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Bangalore Restaurants">Bangalore Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Baroda Restaurants" >Baroda Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Belgaum Restaurants">Belgaum Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Bhatinda Restaurants">Bhatinda Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Bhubaneshwar Restaurants">Bhubaneshwar</A><BR>

			   &nbsp;
			   <A HREF="" title="Chandigarh Restaurants">Chandigarh Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Chennai Restaurants">Chennai Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Cochin Restaurants">Cochin Restaurants</A><BR>
			   &nbsp;
			   <A HREF="" title="Coimbatore Restaurants">Coimbatore Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Darjeeling Restaurants">Darjeeling Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Dehradun Restaurants">Dehradun Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Delhi Restaurants">Delhi Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Faridabad Restaurants">Faridabad Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Goa Restaurants">Goa Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Gurgaon Restaurants">Gurgaon Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Guwahati Restaurants">Guwahati Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Hyderabad Restaurants">Hyderabad Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Jalandhar Restaurants">Jalandhar Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Jamshedpur Restaurants">Jamshedpur Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Jodhpur Restaurants">Jodhpur Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Kanpur Restaurants">Kanpur Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Katra Restaurants">Katra Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Kolkata Restaurants" >Kolkata Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Kullu Restaurants">Kullu Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Lucknow Restaurants">Lucknow Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Manali Restaurants">Manali Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Meerut Restaurants">Meerut Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Mumbai Restaurants">Mumbai Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Mussoorie Restaurants">Mussoorie Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Mysore Restaurants">Mysore Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Nagpur Restaurants">Nagpur Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Nainital Restaurants">Nainital Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Noida Restaurants">Noida Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Panaji Restaurants">Panaji Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Patiala Restaurants">Patiala Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Pune Restaurants">Pune Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Rajkot Restaurants">Rajkot Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Ramnagar Restaurants">Ramnagar Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Rishikesh Restaurants">Rishikesh Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Shimla Restaurants">Shimla Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Srinagar Restaurants">Srinagar Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Surat Restaurants">Surat Restaurants</A><BR>

			   &nbsp;
			   <A HREF="" title="Thiruvananthapuram Restaurants">Thiruvananthapuram</A><BR>

			   &nbsp;
<A HREF="" title="Udaipur Restaurants">Udaipur Restaurants</A><BR>

</td>

<td valign="top" width="42%">
&nbsp;
<A HREF="" title="American Restaurants">American Restaurants in Chennai</A><BR>
&nbsp;
<A HREF="" title="Asian Restaurants">Asian Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Chaat Restaurants">Chaat Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Chinese Restaurants">Chinese Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Continental Restaurants">Continental Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Food Courts Restaurants">Food Courts Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Gujarathi Restaurants">Gujarathi Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Ice-creams">Ice-creams Bar in Chennai </A><BR>
&nbsp;
<A HREF="" title="Jain Food Restaurants">Jain Food Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Karnataka Restaurants">Karnataka Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Mediterranean Restaurants">Mediterranean Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Multi-cuisine Restaurants">Multi-cuisine Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="North West Frontier Restaurants">North West Frontier Restaurants in Chennai </A><BR>
&nbsp;
<A HREF="" title="Punjabi Restaurants">Punjabi Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="South IndianAndhr Restaurants">South IndianAndhra Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Bengali Restaurants">Bengali Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Chettinad Restaurants">Chettinad Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Coffee Shops/Bars Restaurants">Coffee Shops/Bars Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Fast-food Restaurants">Fast-food Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Goan Restaurants">Goan Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Hyderabadi Restaurants">Hyderabadi Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Italian Restaurants">Italian Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Juices Restaurants">Juices Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Kerala Restaurants">Kerala Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Mughlai Restaurants">Mughlai Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="North Indian Restaurants">North Indian Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Pizza Restaurants">Pizza Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Rajasthani Restaurants">Rajasthani Restaurants in Chennai </A><BR>&nbsp;
<A HREF="" title="Thai Restaurants">Thai Restaurants in Chennai </A><BR>&nbsp;
<br>

&nbsp;
<A HREF="" title="American Restaurants">American Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Asian Restaurants">Asian Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Chaat Restaurants">Chaat Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Chinese Restaurants">Chinese Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Continental Restaurants">Continental Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Food Courts Restaurants">Food Courts Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Gujarathi Restaurants">Gujarathi Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Ice-creams">Ice-creams Bar in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Jain Food Restaurants">Jain Food Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Karnataka Restaurants">Karnataka Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Mediterranean Restaurants">Mediterranean Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Multi-cuisine Restaurants">Multi-cuisine Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="North West Frontier Restaurants">North West Frontier Restaurants in Mumbai </A><BR>
&nbsp;
<A HREF="" title="Punjabi Restaurants">Punjabi Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="South IndianAndhr Restaurants">South IndianAndhra Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Bengali Restaurants">Bengali Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Chettinad Restaurants">Chettinad Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Coffee Shops/Bars Restaurants">Coffee Shops/Bars Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Fast-food Restaurants">Fast-food Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Goan Restaurants">Goan Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Hyderabadi Restaurants">Hyderabadi Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Italian Restaurants">Italian Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Juices Restaurants">Juices Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Kerala Restaurants">Kerala Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Mughlai Restaurants">Mughlai Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="North Indian Restaurants">North Indian Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Pizza Restaurants">Pizza Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Rajasthani Restaurants">Rajasthani Restaurants in Mumbai </A><BR>&nbsp;
<A HREF="" title="Thai Restaurants">Thai Restaurants in Mumbai </A><BR>&nbsp;


<br>

&nbsp;
<A HREF="" title="American Restaurants">American Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Asian Restaurants">Asian Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Chaat Restaurants">Chaat Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Chinese Restaurants">Chinese Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Continental Restaurants">Continental Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Food Courts Restaurants">Food Courts Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Gujarathi Restaurants">Gujarathi Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Ice-creams">Ice-creams Bar in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Jain Food Restaurants">Jain Food Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Karnataka Restaurants">Karnataka Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Mediterranean Restaurants">Mediterranean Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Multi-cuisine Restaurants">Multi-cuisine Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="North West Frontier Restaurants">North West Frontier Restaurants in Bangalore</A><BR>
&nbsp;
<A HREF="" title="Punjabi Restaurants">Punjabi Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="South IndianAndhr Restaurants">South IndianAndhra Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Bengali Restaurants">Bengali Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Chettinad Restaurants">Chettinad Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Coffee Shops/Bars Restaurants">Coffee Shops/Bars Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Fast-food Restaurants">Fast-food Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Goan Restaurants">Goan Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Hyderabadi Restaurants">Hyderabadi Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Italian Restaurants">Italian Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Juices Restaurants">Juices Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Kerala Restaurants">Kerala Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Mughlai Restaurants">Mughlai Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="North Indian Restaurants">North Indian Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Pizza Restaurants">Pizza Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Rajasthani Restaurants">Rajasthani Restaurants in Bangalore</A><BR>&nbsp;
<A HREF="" title="Thai Restaurants">Thai Restaurants in Bangalore</A><BR>&nbsp;



</td>
<td valign="top">
<br>
<a href="http://www.restaurants.com/World/WReviewPage.asp?RefNo=1-5149340655&Pg=1">www.restaurants.com</a><BR>
&nbsp;
<a href="http://www.restaurant.com/rdc_site.net/listings.aspx?pgn=gcp&SRC=ZIP&zip=06460&SearchRadius=15">www.restaurant.com</a><BR>
&nbsp;
<a href="yellowpages.sulekha.com/chennai/food-dining/restaurant/sec-303.htm">www.sulekha.com</a><BR>
&nbsp;
<a href="www.nyindia.us/chennai-restaurant-review.html">www.nyindia.us</a><BR>
&nbsp;
<a href="www.menupages.com/restaurantdetails.asp?areaid=0&neighborhoodid=0&cuisineid=39&restaurantid=5186">www.menupages.com</a><BR>
&nbsp;

<a href="www.indianfoodforever.com/eating-out/restaurants/chennai/">www.indianfoodforever.com</a><BR>
&nbsp;
<a href="answers.yahoo.com/question/index?qid=20080519215940AAejBVD">www.yahoo.com</a><BR>
&nbsp;
<a href="www.tripadvisor.com/Restaurants-g304556-c20-Chennai_Madras_Tamil_Nadu.html"> www.tripadvisor.com</a><BR>
&nbsp;
<a href="travel.nytimes.com/travel/guides/asia/india/chennai/restaurants.html">www.travel.nytimes.com</a><BR>
&nbsp;
<a href="www.worldexecutive.com/cityguides/chennai/restaurants.html">www.worldexecutive.com</a><BR>
&nbsp;
<a href="http://www.saravanabhavan.com/restaurants.php">www.saravanabhavan.com</a>
<p>



</td>


</tr></table>

		       </TD>
		      </TR>



		      <TR>
			  			 			   <TD>
			  &nbsp;			 			   </TD>
			  		      </TR>
			  		     <TR bgcolor="F88017" >
			  			   <TD height="20" >
			   <font color="white" size="3"><b>&nbsp;&nbsp;<u>Restaurants2eat.com offers</u></b></font>
			<br>

			  <font color="white"><b>&nbsp;&nbsp;Search Restaurants &nbsp;&nbsp;&nbsp; Online Reservations &nbsp;&nbsp; &nbsp;Get a Quote &nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;Online Order</b><font>
			  <br>
			  &nbsp;&nbsp;<img src="images/search.jpg">&nbsp;&nbsp;&nbsp;<img src="images/online.jpg" height="114" width="110">&nbsp;&nbsp;&nbsp;<img src="images/getquote.jpg" height="114" width="110">&nbsp;&nbsp;&nbsp;<img src="images/online_order.jpg" height="114" width="110">
			  			   </TD>
		      </TR>

		     </TABLE>

		    </TD>

		   </TR>
		  </TABLE>

	</td>
 </tr>

</table></div></form>
<table border="0" width="910" cellspacing="0" cellpadding="0"   valign="top" bgcolor="#FFFFFF">
<tr><td height="25">&nbsp;</td></tr>
</table>
</body>
</html>