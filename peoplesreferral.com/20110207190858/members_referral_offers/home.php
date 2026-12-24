<html>
<head>
<title>Looking for Members for referral offers/programs - Find your referral members Just a click away</title>
<meta  name='description' content="Find a member for referral offers and Post a request to get referral friends" />
<meta  name='keywords' content="search, find, referral offers, referral friends, referral buddy, referral member, looking for referral offers, looking for members, who can refer me, i want to refer"/>

<link rel="stylesheet" href="css/style.css" type="text/css" />

</head>

<script>
var image_name1_rollin="one-on.gif";var image_name2_rollin="two-on.gif";var image_name3_rollin="three-on.gif";var image_name1_rollout="one-off.gif";var image_name2_rollout="two-off.gif";var image_name3_rollout="three-off.gif";

function change_image(id,event_name,img_url){var image_name;for(var i=1;i<=3;i++){if(event_name=="rollin"){image_name=document.getElementById("digit"+i).src;if(id==i){if(image_name!=img_url+eval("image_name"+i+"_rollin")){document.getElementById("digit"+i).src=img_url+eval("image_name"+i+"_rollin")}}else{document.getElementById("digit"+i).src=img_url+eval("image_name"+i+"_rollout")}}else{image_name=document.getElementById("digit"+i).src;document.getElementById("digit"+i).src=img_url+eval("image_name"+i+"_rollout")}}return false};
function loginCheck()
{
if (document.frm_subt_home.username.value == "")
  {
    alert("Please enter a value for the \"username\" field.");
    document.frm_subt_home.username.focus();
    return (false);
  }else  if (document.frm_subt_home.password.value == "")
  {
    alert("Please enter a value for the \"password\" field.");
    document.frm_subt_home.password.focus();
    return (false);
  }else
  {

//document.frm_home.action="redirect.php";

document.frm_subt_home.submit();
  }

}



function isEmpty(val)
{
if (val.match(/^s+$/) || val == "")
{
return true;
}
else
{
return false;
}
}

function search_referrals()
{
var looking_for1 = document.frm_home.looking_for.options[document.frm_home.looking_for.selectedIndex].value;
//alert("looking_for"+looking_for1);

var referral_for1= document.frm_home.select_your_referral.options[document.frm_home.select_your_referral.selectedIndex].value;

//alert("re"+referral_for1);
var state_name1 = document.frm_home.state_name.options[document.frm_home.state_name.selectedIndex].value;
//alert("state_name1"+state_name1);
if(referral_for1=="Select Your Referral")
{
alert("Please select your referral");
    return (false);
}else if(state_name1=="Select a State")
{
alert("Please select a  state");
    return (false);
}else
{
document.frm_home.submit();
}

}

</script>
<body>
<form name="frm_subt_home" method="post" action="redirect.php" onSubmit="return loginCheck();">
<table border="0" width="1000px" cellspacing="0" cellpadding="0"   valign="top" align="center"  >
	<tr height="20" >

	<td>


			<table border="0" width="1000px" cellspacing="0" cellpadding="0"   valign="top" >

			<tr height="60">
				<TD align="left" width="100" class="title"><img src="images/peoplesreferral_5.gif" border="0">
				</TD>
				<TD align="right" width="220" class="ref_top">PeoplesReferral.com is a place to find a members who can refer you or who you want to refer!!!
				</TD>

				<td	align="right" class="topmenu" valign="top" >
						<table border="0" align="right">
							<tr><td align="right">
						 <a href="home.php">Home</a>| <a href="aboutus.php"> About Us </a>| <a href="contactus.php">Contact Us</a>| <a href="advertise.php">Advertise </a>| <a href="contactus.php">Affiliates</a> | <a href="contactus.php">Partners </a>| <a href="contactus.php">Privacy Policy</a> | <a href="contactus.php"> Site Map</a>
						 </td></tr>
						 <tr>
						 <td class="privacy" align="right">
						 <b><u>Privacy Note:</u></b><i>Please DO NOT post your person information such as email address , phone number in the message.</i><font color="green">
						 Please <a href="">refer</a> this site to your friends and families.
						</font>
						</td></tr>
						</table>

				</td>

				</tr>

				</table>

	</td></tr>
</table>

<table border="0" width="1000px" cellspacing="0" cellpadding="0"   valign="top" >

<tr>

<td id="dolphinnav" valign="center">

	<table border="0" class="content">

						<tr>
						<td width="100">&nbsp;</td>
						 <td class="login" align="right"><b>Username (e-Mail Id) :</b></td>
						 <td><input class="textbox" type="text" name="username" value=""></td>

							 <td class="login" align="right"><b>Password :</b></td>
							 <td class="login"><input class="textbox" type="password" name="password" value=""></td>
								 <td colspan="2" class="login"><input class="submit" type="submit" name="login" value="Login">
							<b>Not a member yet?</b>&nbsp;&nbsp;<a class="login" href="signup.php"><b><u>Sign up for Free</a></u></b>
							</td>
						</tr>

	</table>


</td>

	</tr>

</table>

<table height="210px" width="1000px" border="0">

<tr>
<td>
<img src="images/referral_people.gif">
</td>
<td>
	<table border="0" width="300px" class="refban_front" cellspacing="0" cellpadding="0" >

		<tr>
		<td class="refban_border"   align="center" height="30" colspan="2"><b>Latest Referral Programs</b></td>
		</tr>

		<tr><td valign="top" id="news" class="ref">

					<script src="http://l.yimg.com/a/i/us/pps/listbadge_1.1.js">{"pipe_id":"5b625493859cf4404db166e2bf640c93","_btype":"list", "hideHeader":"true", "evenBackgroundColor":"none","oddBackgroundColor":"none","height":"180px"}</script>


		</td>
		</tr>



	</table>
</td>
<td>

 <!--PSL_EN_1 start-->
 <table cellspacing="0" cellpadding="0" border="0" width="329" >
 </form><form name="frm_home" method="post" action="search_referral_member.php" onSubmit="return search_referrals();">

 <tr>
  	<td width="10px" height="24px" style="background:url(images/left_top.gif) no-repeat;  padding-right:10px; padding-top:5px;" >

  	</td>
 	<td bgcolor="#6aa8cf">&nbsp;
  	</td>
  	<td bgcolor="#6aa8cf">&nbsp;
  	</td>
  	<td width="10px" height="24px" style="background:url(images/right_top.gif) no-repeat;  padding-right:10px; padding-top:5px;">
  	</td>
 </tr>

<tr>
  	<td width="10px" bgcolor="#6aa8cf">
	&nbsp;
  	</td>
 	<td bgcolor="#6aa8cf" class="login">
	<b>Looking for<b>
	</td>
	<td bgcolor="#6aa8cf">
	<select  id="looking_for" name="looking_for"  class="home">
	<option value="Members who refer you">Members who refer you</option>
	<option value="Members who want to you refer">Members who want to you refer</option>
	<select>
  	</td>
  	<td width="10px" bgcolor="#6aa8cf">	&nbsp;
  	</td>
 </tr>

<tr>
  	<td width="10px" bgcolor="#6aa8cf">
	&nbsp;
  	</td>
 	<td bgcolor="#6aa8cf" class="login">
	<b>Referral for  <b>
	</td>
	<td bgcolor="#6aa8cf">
	<select id="select_your_referral" name="select_your_referral"  class="home">
	<option value="Select Your Referral">Select Your Referral</option>
	<option value="Select Your Referral">Select Your Referral</option>
	<option value="Apartment Lease">Apartment Lease</option>
	<option value="New Bank Account">New Bank Account</option>
	<option value="Wholesale Stores">Wholesale Stores</option>
	<option value="New cellphone Connection">New Cellphone Connection</option>
	<option value="VIOP Phone Connection">VIOP Phone Connection</option>
	<option value="Calling Cards">Calling Cards</option>
	</select>
  	</td>
  	<td width="10px" bgcolor="#6aa8cf">	&nbsp;
  	</td>
 </tr>
<tr>
  	<td width="10px" bgcolor="#6aa8cf">
	&nbsp;
  	</td>
 	<td bgcolor="#6aa8cf" class="login">
	<b>State <b>
	</td>
	<td bgcolor="#6aa8cf">
			<select id="state_name" name="state_name"  class="home">
			<option value="Select a State">Select a State</option>
			<option value="Alabama">Alabama</option>
			<option value="Alaska">Alaska</option>
			<option value="Arizona">Arizona</option>
			<option value="Arkansas">Arkansas</option>
			<option value="California">California</option>
			<option value="Colorado">Colorado</option>
			<option value="Connecticut">Connecticut</option>
			<option value="Delaware">Delaware</option>
			<option value="Florida">Florida</option>
			<option value="Georgia">Georgia</option>
			<option value="Hawaii">Hawaii</option>
			<option value="Idaho">Idaho</option>
			<option value="Illinois">Illinois</option>
			<option value="Indiana">Indiana</option>
			<option value="Iowa">Iowa</option>
			<option value="Kansas">Kansas</option>
			<option value="Kentucky">Kentucky</option>
			<option value="Louisiana">Louisiana</option>
			<option value="Maine">Maine</option>
			<option value="Maryland">Maryland</option>
			<option value="Massachusetts">Massachusetts</option>
			<option value="Michigan">Michigan</option>
			<option value="Minnesota">Minnesota</option>
			<option value="Mississippi">Mississippi</option>
			<option value="Missouri">Missouri</option>
			<option value="Montana">Montana</option>
			<option value="Nebraska">Nebraska</option>
			<option value="Nevada">Nevada</option>
			<option value="NewHampshire">NewHampshire</option>
			<option value="NewJersey">NewJersey</option>
			<option value="NewMexico">NewMexico</option>
			<option value="NewYork">NewYork</option>
			<option value="NorthCarolina">NorthCarolina</option>
			<option value="NorthDakota">NorthDakota</option>
			<option value="Ohio">Ohio</option>
			<option value="Oklahoma">Oklahoma</option>
			<option value="Oregon">Oregon</option>
			<option value="Pennsylvania">Pennsylvania</option>
			<option value="RhodeIsland">RhodeIsland</option>
			<option value="SouthCarolina">SouthCarolina</option>
			<option value="SouthDakota">SouthDakota</option>
			<option value="Tennessee">Tennessee</option>
			<option value="Texas">Texas</option>
			<option value="Utah">Utah</option>
			<option value="Vermont">Vermont</option>
			<option value="Virginia">Virginia</option>
			<option value="Washington">Washington</option>
			<option value="WestVirginia">WestVirginia</option>
			<option value="Wisconsin">Wisconsin</option>
			<option value="Wyoming">Wyoming</option>
			</select>
</td>
  	<td width="10px" bgcolor="#6aa8cf">	&nbsp;
  	</td>
 </tr>


 <tr>
   	<td bgcolor="#6aa8cf" colspan="4" align="center">
   	&nbsp;
  	</td>
 </tr>

 <tr>
   	<td bgcolor="#6aa8cf" colspan="4" align="center">
   	<a href="#" onclick="search_referrals();"><img src="images/search.gif" border="0"/></a>
  	</td>
 </tr>

  <tr>
   	<td width="10px" height="24px" style="background:url(images/left_bottom.gif) no-repeat;  padding-right:10px; padding-top:5px;" >

   	</td>
  	<td bgcolor="#6aa8cf">&nbsp;
   	</td>
   	<td bgcolor="#6aa8cf">&nbsp;
  	</td>
   	<td width="10px" height="24px" style="background:url(images/right_bottom.gif) no-repeat;  padding-right:10px; padding-top:5px;">
   	</td>
 </tr>

 <!-- PSL change the images for the BG design curve -->
</form>
 </table>
<!--PSL_EN_1 end-->



</td>

</tr>
</table>



<table height="80px" width="1000px" border="0" class="tableBgp" >

<tr>

<td align="left" >
<div   style="width: 230px; height: 75px; border-right: 1px solid #ffffff;">
<div style="padding-top: 13px;">
<a href="/registration/user/index.php">
<img id="digit1" src="images/one-off.gif" width="43" height="43" border="0" align="left" hspace="13" alt="1"></a>
<a href="signup.php" class="wf">Register</a><br><a href="signup.php" class="wfc">
create your profile for someone to refer you or refer someone!.</a>
</div>
</div>
</td>
<td align="left"><div   style="width: 250px; height: 75px; border-right: 1px solid #ffffff;" >
<div style="padding-top: 13px;"><a href="search_referral_member.php" ><img   src="images/two-off.gif" width="43" height="43" border="0" align="left" alt="2"></a><a href="search_referral_member.php"  class="wf">Search</a><br><a href="search_referral_member.php" class="wfc">
for members who can refer you or who you can refer for any membership!.</a>
</div>
</div>
</td>

<td lign="left">
<div   style="width: 230px; height: 75px; border-right: 1px solid #ffffff;" >
<div style="padding-top: 13px;">
<a href="contact_referral_members.php"><img   src="images/three-off.gif" width="43" height="43" border="0" align="left" alt="3"><a href="contact_referral_members.php"  class="wf">Contact</a><br><a href="contact_referral_members.php"  class="wfc">
all members who can refer you or who you can refer via email, phone!.</a>
</div>
</div>
</div>

</td>


<td lign="left">
<div   style="width: 230px; height: 75px;" >
<div style="padding-top: 13px;">
<a href="signup.php"><img  src="images/registerbut.gif" width="132" height="32"border="0" align="left" alt="3"></a>
</div>
</div>
</div>

</td>

</tr>
</table>

<table height="40px" width="1000px" border="1"  cellspacing="0" cellpadding="0">

<tr>

<td align="left" class="site_link">
<a href="search_referral_member.php">Alabama</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Alaska</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Arizona</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Arkansas</a>&nbsp;|&nbsp;<a href="search_referral_member.php">California</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Colorado</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Connecticut</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Delaware</a>&nbsp;|&nbsp;<a href="Florida">Florida</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Georgia</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Hawaii</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Idaho</a>&nbsp;|&nbsp;<a href="Illinois">Illinois</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Indiana</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Iowa</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Kansas</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Kentucky</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Louisiana</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Maine</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Maryland</a>
</td>
<tr>

<td align="left" class="site_link">
<a href="search_referral_member.php">Massachusetts</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Michigan</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Minnesota</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Mississippi</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Missouri</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Montana</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Nebraska</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Nevada</a>&nbsp;|&nbsp;<a href="search_referral_member.php">NewHampshire</a>&nbsp;|&nbsp;<a href="search_referral_member.php">NewJersey</a>&nbsp;|&nbsp;<a href="search_referral_member.php">NewMexico</a>&nbsp;|&nbsp;<a href="search_referral_member.php">NewYork</a>&nbsp;|&nbsp;<a href="search_referral_member.php">NorthCarolina</a>&nbsp;|&nbsp;<a href="search_referral_member.php">NorthDakota</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Ohio&nbsp;|&nbsp;<a href="search_referral_member.php">Oklahoma</a> </td>
<tr>

<td align="left" class="site_link">
<a href="search_referral_member.php">Oregon</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Pennsylvania</a>&nbsp;|&nbsp;<a href="search_referral_member.php">RhodeIsland</a>&nbsp;|&nbsp;<a href="search_referral_member.php">SouthCarolina</a>&nbsp;|&nbsp;<a href="search_referral_member.php">SouthDakota</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Tennessee</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Texas</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Utah</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Vermont</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Virginia</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Washington</a>&nbsp;|&nbsp;<a href="search_referral_member.php">WestVirginia</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Wisconsin</a>&nbsp;|&nbsp;<a href="search_referral_member.php">Wyoming</a></td>
</table>


<table height="40px" width="1000px" border="0"  cellspacing="0" cellpadding="0">
<tr>
<td height="5px">
&nbsp;
</td>
</tr>
<tr>
<td>
<b>Referral offers that are going on<b>
<br>
<div class="submit">
Refer a friend to costco and each of you will recieve a $10 costco cash card.
<br>Refer a friend for apartment one year lease and you get $$$
<br>
Refer a friend to Chase for opening a new account at a branch and earn cash
<br>
Refer a friend to Vonage for new VOIP connection and get 2 months free
<br>
Refer your friends to Sprint starting 7/12/09 and you get$50, and your friends get $25
<br>http://www.sprint.com/landings/refrewards/?id8=vanity:referafriend
</div>


</td>
</tr>
</table>

<table cellspacing="0" cellpadding="0" border="0" width="1000px" height="30px" >
<tr><td>&nbsp;</td></tr>
</table>

<table cellspacing="0" cellpadding="0" border="0" width="980px" bgcolor="#d0e4f1" >

 <tr>
  	<td width="10px" height="24px" style="background:url(images/t_left.gif) no-repeat;  padding-right:10px; padding-top:5px;" >

  	</td>
 	<td bgcolor="#d0e4f1">&nbsp;
  	</td>
  	<td bgcolor="#d0e4f1">&nbsp;
  	</td>
  	<td width="10px" height="24px" style="background:url(images/t_right.gif) no-repeat;  padding-right:10px; padding-top:5px;">
  	</td>
 </tr>
<tr>
<td bgcolor="#d0e4f1" height="124px">

		<table cellspacing="0" cellpadding="0" border="0" width="980px" bgcolor="#d0e4f1" >
		<tr>
		<td width="50px">
		&nbsp;
		</td>


		<td  class="topmenu" width="100px">
			<a href="home.php"><b><u>Site Links</a></u></b>
			<br><a href="home.php">Home</a>
			<br><a href="aboutus.php">About Us</a>
			<br><a href="contactus.php">Contact Us</a>
			<br><a href="contactus.php">Advertise</a>
			<br><a href="contactus.php">Affiliates</a>
			<br><a href="contactus.php">Partners</a>
			<br><a href="contactus.php">Privacy Policy</a>
			<br><a href="contactus.php">Site Map</a>
		</td>

		<td  class="topmenu" valign="top" width="100px">
			<a href="home.php"><b><u>Tools</a></u></b>
			<br><a href="search_referral_member.php">Search Members</a>
			<br><a href="contact_referral_members.php">Contact Members</a>
			<br><a href="post_referrals.php">Post Referrals</a>
			<br><a href="home.php">My Inbox</a>
			<br><a href="home.php">My Profile</a>

		</td>

		<td  class="topmenu" valign="top" width="100px">
			<a href=""><b><u>Services</a></u></b>
			<br><a href="signup.php">Signup</a>
			<br><a href="signup.php">Login</a>
			<br><a href="signup.php">Forgot Username</a>
			<br><a href="signup">Forgot password</a>
		</td>
		<td  class="topmenu" valign="top" width="200px">
			<a href=""><b><u>External Links</a></u></b>
			<br><a href="http://twitter.com/peoplesreferral"><img src="images/peoples_twitter.gif" border="0"></a>
			<br><a href="signup.php"><img src="images/peoples_Facebook.gif" border="0"></a>
			</td>
		</tr>

		</table>

</td>
</tr>

<tr>
   	<td width="10px" height="24px" style="background:url(images/b_left.gif) no-repeat;  padding-right:10px; padding-top:5px;" >

   	</td>
  	<td bgcolor="#d0e4f1">&nbsp;
   	</td>
   	<td bgcolor="#d0e4f1">&nbsp;
  	</td>
   	<td width="10px" height="24px" style="background:url(images/b_right.gif) no-repeat;  padding-right:10px; padding-top:5px;">
   	</td>
 </tr>
</body>
</html>

