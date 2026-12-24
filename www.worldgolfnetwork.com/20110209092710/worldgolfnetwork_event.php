


<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
<title>Executive Golf Networking – Golf For Business Connection – WorldGolfNetwork.Com</title>
<meta name="keywords" content="Golf, execuitive, business, golf network, business golf, executive golf, golf business connection, golf executive connection, business to business golf, golf for business, golf for meeting executive, golf for executive connection, golf for business opportunity, meeting executive, executive connection, business connection, business opportunity, franchise business, franchise opportunity, social network franchise" />
<meta name="description" content="Executive Golf Networking Franchise - Unique Business Franchise Opportunity - 'Where executives connect' - WorldGolfNetwork.Com" />
<meta name="verify-v1" content="UdCvTxBHajeGVA1eV/v5CAWHcsHjlIc/E+DA+c/PI8o=" />
<META name="y_key" content="fadf741dedd9792b"/>
<meta name="msvalidate.01" content="D0DCC90A180CF0DA9B2DBD7551B03F58" />
<link href="Style/WorldGolf.css" rel="stylesheet" type="text/css" />
<style type="text/css">
img, div, a, input {
	behavior: url(Style/iepngfix.htc)
}
</style>
<link rel="stylesheet" type="text/css" media="screen" href="calendar/datePicker.css">
<!-- page specific styles -->
<link rel="stylesheet" type="text/css" media="screen" href="calendar/demo.css">
<script type="text/javascript" src="js/ajax.js"></script>
<!-- jQuery -->
<script type="text/javascript" src="calendar/jquery-1.2.6.min.js"></script>
<!-- required plugins -->
<script type="text/javascript" src="calendar/date.js"></script>
<!-- jquery.datePicker.js -->
<script type="text/javascript" src="calendar/jquery.datePicker.js"></script>
<script type="text/javascript" charset="utf-8">
           $(function()
            {
				$('.date-pick').datePicker({startDate:'01/01/1996'});
            });

$(document).ready(function(){
	//hide the all of the element with class msg_body
	$(".msg_body").hide();
	//toggle the componenet with class msg_body
	$(".msg_head").click(function(){
		$(this).next(".msg_body").slideToggle(600);
	});
});

function submit_page(str){
		//return false;
		//document.getElementById("frm").submit();
		location.href = "worldgolfnetwork_event.php?"+document.getElementById("qstring").value+"&chap="+ document.getElementById("show_chap").options[document.getElementById("show_chap").selectedIndex].value;
}

function check_reg(){
	var t_name 	= trim(document.getElementById('txt_name').value);
	var t_email	= trim(document.getElementById('txt_email').value);
	var t_phone	= trim(document.getElementById('txt_phone').value);
	
	if(t_name == ""){
		alert("Please type the name");
		document.getElementById('txt_name').focus();
		return false;
	}else if(t_email == ""){
		alert("Please type the email");
		document.getElementById('txt_email').focus();
		return false;
	}else if(!checkEmail(t_email)){
		alert("Your email is invalid");
		document.getElementById('txt_email').focus();
		return false;
	}else if(t_phone == ""){
		alert("Please type the phone");
		document.getElementById('txt_phone').focus();
		return false;
	}
	document.frmCaptcha.submit();

}

function checkEmail(txt_email) 
{
	if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(txt_email)){
	  return (true);
	}
	
	return (false)
}

function trimLeft(s)
{
 var i;
 i=0;
 var n;
 n = s.length;
 while((i<n)&&(s.charAt(i)==' ')) i++;
	s = s.substring(i);
 return(s);
} 

/*
 trimRight
 Remove all spaces at the end of a string
*/
function trimRight(s)
{
 var n;
 n = s.length;
 var i;
 i = s.length-1;
 while((i>=0)&&(s.charAt(i)==' ')) i--;
	s = s.substring(0,i+1);
 return(s);
}

/* 
 trim
 Remove all leading and trailing spaces in a string
*/
function trim(s)
{
 s = trimLeft(s);
 s = trimRight(s);
 return(s);
}

function popup(url) 
{
 var width  = 800;
 var height = 600;
 var left   = (screen.width  - width)/2;
 var top    = (screen.height - height)/2;
 var params = 'width='+width+', height='+height;
 params += ', top='+top+', left='+left;
 params += ', directories=no';
 params += ', location=no';
 params += ', menubar=no';
 params += ', resizable=no';
 params += ', scrollbars=yes';
 params += ', status=no';
 params += ', toolbar=no';
 newwin=window.open(url,'Google Map', params);
 if (window.focus) {newwin.focus()}
 return false;
}
</script>
<script language="JavaScript" type="text/javascript" src="capcha/ajax_captcha.js"></script>
</head>
<body leftmargin="0" topmargin="0">
<div id="Layout">
  <!-- top -->
  <script language="javascript">
function check_default(str){
	if(str == "User Name:"){
		document.getElementById("txt_username").value= "";
	}
}
</script>
<div  style="width: 100%;height:140px;margin:0;float:left;background-image:url(images/TopBanner_01.png);background-position: left;background-repeat: no-repeat;">
  <div id="Left_TopBanner">&nbsp;</div>
  <div id="Login_TopBanner">
    <form method="post" style="margin:0px" action="do_login.php">
    <p class="FormLogin"><img src="images/FormLogin_03.png" /></p>
    <p class="FormLoginAcc">
      <input class="input" style="width:100px;padding-top:5px;" value="" name="txt_username" id="txt_username" type="text" />
    </p>
    <p class="FormLogin"><img src="images/FormLogin_05.png" /></p>
    <p class="FormLogin"><img src="images/FormLogin_03.png" /></p>
    <p class="FormLoginAcc">
      <input class="input" style="width:100px;padding-top:5px;" name="txt_pass" id=="txt_pass" type="password" />
    </p>
    <p class="FormLogin"><img src="images/FormLogin_05.png" /></p>
    <div id="InfoFormLogin">
    	<div style="clear:both;height:5px"></div>
      <p class="InfoFormLogin"><!--<a href="#">Forgot Password?</a> | -->&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="worldgolfnetwork.php?step=reg">Sign Up Now!</a> </p>
      <p class="InfoFormLogin" style="padding-left:10px;">
        <input type="image" src="images/LoginBT_10.png" />
      </p>
    </div>
    </form>
      </div>
</div>
<div id="MenuBar">
  <UL>
    <li><img src="images/MenuBar_02.png" border="0"/></li>
    <li><img src="images/MenuBar_03_01.png" border="0"/></li>
    <li>
      <p class="MenuBar"><a href="index.php">Home</a></p>
    </li>
    <li><img src="images/MenuBar_04.png" border="0"/></li>
    <li>
      <p class="MenuBar"><a href="worldgolfnetwork.php?act=1">About US </a></p>
    </li>
    <li><img src="images/MenuBar_06.png" border="0"/></li>
    <li>
      <p class="MenuBar"><a href="worldgolfnetwork_event.php">EVENT SCHEDULE</a></p>
    </li>
    <li><img src="images/MenuBar_08.png" border="0"/></li>
    <li>
      <p class="MenuBar"><a href="worldgolfnetwork.php?act=2">MEMBERSHIP</a></p>
    </li>
    <li><img src="images/MenuBar_10.png" border="0"/></li>
    <li>
      <p class="MenuBar"><a href="worldgolfnetwork.php?act=3">PARTNERSHIP</a></p>
    </li>
    <li><img src="images/MenuBar_12.png" border="0"/></li>
    <li>
      <p class="MenuBar"><a href="worldgolfnetwork.php?act=4">Franchise Opportunities</a></p>
    </li>
    <li><img src="images/MenuBar_14.png" border="0"/></li>
  </UL>
</div>
<div id="BottomMenuBar">
  <div id="LeftBottomMenuBar"><img src="images/LeftBottomMenuBar_15.png" /></div>
  <div id="RightBottomMenuBar"><img src="images/RightBottomMenuBar_16.png" /></div>
</div>
  <!-- top -->
  <div id="MainInfo">
    <div id="LeftComlum">
      <!-- left menu- -->
      <div id="LeftMenu">

  <UL>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="index.php">Home</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_event.php?type=list&cat=ZWN8MQ==&name=U29jaWFsIE5ldHdvcmsgU2NoZWR1bGU=">Social Network Schedule</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_event.php?type=list&cat=ZWN8Mw==&name=R29sZiBTY2hlZHVsZQ==">Golf Schedule</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_event.php?type=gala&name=R2FsYSBFdmVudA==">Gala Event</a></p>

    </li>
 	<li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork.php?act=11">Event Planning Services</a></p>

    </li>
    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_specialoffers.php">Special Offers</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_memberdir.php">Member Directory</a></p>

    </li>

    <!--<li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_shop.php?act=shopping">Shop World Network</a></p>

    </li>-->

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_gallery.php">Gallery</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_alliances.php">Alliances</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_news.php">News</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork.php?act=10">Help</a></p>

    </li>

    <li onMouseOver="this.className='LeftMenuItemOver'" onMouseOut="this.className=''">

      <p class="LeftMenuItem"><a href="worldgolfnetwork_contact.php">Contact Us</a></p>

    </li>

  </UL>

</div>

      <!-- left menu- -->
      <!-- contact box -->
      <div style="float:left;width:224px;height:auto;background:url(images/contact_bg.jpg) repeat-y">
	<div style="float:left;background:url(images/contact_top.jpg) no-repeat;width:224px;height:8px"></div>
    <div style="float:left;background:url(images/contact_flag.jpg) top right no-repeat;width:224px;height:auto">
               
<div id="ContactUs">
  <p class="ContactUs_Title">Contact Us</p>
  
<p class="ContactUs">Tel 	: 201-497-6217</p> 
<p class="ContactUs">Mail	: 618 Antrim Rd, River Vale NJ 		  07675</p> 
<p class="ContactUs">Email : info@worldgolfnetwork.com</p>  
</div>
 <div id="powered" style="text-align:center"><p class="ContactUs_Title" style="text-align:left">Website designed by</p><br />

<a href="http://www.conabiz.com" target="_blank"><img src="images/logo.png" width="200" height="57" border="0" /></a><br /><br />

<a href="http://www.conabiz.com" target="_blank" style="color:#FFFFFF;font-size:14px;font-family:Arial, Helvetica, sans-serif;font-weight:bold">www.conabiz.com</a>
</div>
    </div>
</div>
      <!-- contact box -->
    </div>
    <div id="Content">
      <div id="body_events">
                <div id="Testimonial_TitleLeft">
          <p class="Testimonial_TitleLeft">EVENTS
                      </p>
        </div>
                <div id="body_event">
          <table width="535px" align="center" style="font-size: 9pt;" cellpadding="0" cellspacing="1">
<tr><td align="right"><input type="button" value="View all events" class="button_style" style="float:right;cursor:pointer" onclick="location.href='worldgolfnetwork_event.php?type=list&view=coming'" /></td></tr>
<tr><td valign="top">

<p class="text"><strong>World Golf Network sponsors many events all year long.</strong>&nbsp; <br /><br /><strong>Chapter Golf Outings<br /><br /></strong>Once
a month, each regional chapter meets for a golf outing.&nbsp; Everyone
arrives for breakfast, then an hour later there is a shotgun start.&nbsp; We
match members with other executives whom they would like to meet so
that the day is an efficient use of everyone's time. After golfing and
developing valuable relationships, the golfers come back to the
clubhouse for lunch and a great opportunity to network with the whole
group. <br /><br /><strong>Private Outings<br /><br /></strong>Private outings
are a great way for our members to make more connections.&nbsp; World Golf
Network will bring someone out, not from the membership, but someone
from our personal database of over 4000 decision makers specifically
for the member.&nbsp; The member in return will bring out a decision maker
on our behalf.&nbsp; We take care of golf for the day and the member only
pays for lunch for the foursome. <br /><br /></p> 
<p><strong>Corporate Outings</strong> <br /><br />Let World
Golf Network make your company's golf outing a memorable one. We will
get you a great&nbsp;price&nbsp;and can even invite decision makers on your behalf.&nbsp; We will make the arrangements with the course, all you have to do is
invite your guests.&nbsp; This offers you the chance to hold a golf outing
without the work, a reduced cost and potential clients handpicked by
World Golf Network. <br /><br /><strong>Annual Gala<br /><br /></strong>Meet
over 300 decision makers, eat gourmet food, enjoy the open bar, and
most importantly, get deals done at the Annual Gala, held the first
Thursday of February.&nbsp; This is the networking event of the year and
should not be missed.&nbsp; <br /><br /><strong>Social Networking<br /><br /></strong>Just
because you love to play games does not mean you are not professional.&nbsp; The number of deals that have occurred during World Golf Network
outings proves that work and games can mix.&nbsp; During the fall, we host a poker night where you can network
with up to 100 other Executives.&nbsp; The antis will go up
throughout the night and the winner(s) at the end will get the pot. In
the spring you can attend our Wii Golf night. This tournament will have a
first, second and third place winners based on highest scores.&nbsp; There are no walk-ins at our social networking parties, World Golf Network limits the number of companies per industry and
all events are for Decision Makers Only. <br /><br /><strong>Private Events<br /><br /></strong>If
you want more decision makers to attend your upcoming event, World Golf Network can help.&nbsp; As a co-sponsor, we can invite the types of decision makers you are looking to meet and help you plan your event.<br /></p></td></tr>
<tr><td align="right"><input type="button" value="View all events" class="button_style" style="float:right;cursor:pointer" onclick="location.href='worldgolfnetwork_event.php?type=list&view=coming'" /></td></tr>
</table>        </div>
        <div id="bottom_event"></div>
      </div>
      <div id="left_colum_events_1">
        <div class="bg_quicklink">QUICK LINKS</div>
        <div class="body_quicklink"> 
          <a href="worldgolfnetwork_event.php?type=list&view=coming" class="title">Coming event</a><br />
          <a href="worldgolfnetwork_event.php?type=list&view=announced" class="title">Announced event</a><br />
          <a href="worldgolfnetwork_event.php?type=list" class="title">All events</a><br />
          <a href="worldgolfnetwork_event.php?type=list&cat=ZWN8Mw==&name=R29sZiBTY2hlZHVsZQ==" class="title">Golf Schedule</a><br />
          <a href="worldgolfnetwork_event.php?type=list&cat=ZWN8MQ==&name=U29jaWFsIE5ldHdvcmtpbmcgRXZlbnRz" class="title">Networking  Events</a><br />
          <a href="worldgolfnetwork_event.php?type=gala&name=R2FsYSBFdmVudA==" class="title">Gala Event</a><br />
          <a href="worldgolfnetwork_event.php?type=list&cat=ZXR8Mw==&name=Q29ycG9yYXRlIEV2ZW50cw==" class="title">Corporate Events</a><br />
          <a href="worldgolfnetwork_event.php?type=list&cat=ZXR8Mg==&name=UHJpdmF0ZSBFdmVudHM=" class="title">Private Events</a><br />
          <!--   <a href="worldgolfnetwork_event.php?type=list&name=RXZlbnRzIEFyY2hpdmU=" class="title">Events Archive</a>-->
        </div>
        <div class="bottom_quicklink"></div>
        <div class="bg_quicklink">SEARCH</div>
        <div class="body_quicklink">
          <form id="form1" name="form1" method="get" action="">
            <label>
            <div align="left">
              <input type="text" name="txt_event_title" id="txt_event_title" value="Type event name" style="width:150px" />
            </div>
            </label>
            <p align="left">
              <label>
              <select name="cbo_city" id="cbo_city" style="width:150px" ><option value="0">--- All city ---</option><option value="2543">Parsippany</option><option value="42081">New Hempstead</option><option value="2635">Hamburg</option><option value="3830">Ossining</option><option value="42087">Newton</option><option value="42082">Langrangeville</option><option value="2823">Sparta</option><option value="3795">Carmel</option><option value="42088">Hardyston</option><option value="4642">Poughkeepsie</option><option value="42089">River Vale</option><option value="4595">Hopewell Junction</option><option value="42083">Hardyston</option><option value="3904">Monroe</option><option value="2561">East Rutherford</option><option value="2642">Mahwah</option><option value="2734">Red Bank</option><option value="3604">New York</option><option value="4209">Sayville</option><option value="4118">Oceanside</option><option value="3958">Port Washington</option><option value="4095">Glen Head</option><option value="3942">Floral Park</option><option value="4160">Commack</option><option value="4178">Melville</option><option value="3855">White Plains</option><option value="4139">Amityville</option><option value="42151">Lake Success</option><option value="4103">East Meadow</option></select>              </label>
            </p>
            <p align="left">
              <label>Date start:
              <input name="date_start" id="date_start" class="date-pick" value="From" readonly="readonly" style="width:130px"/>
              </label>
            </p>
            <p align="left">
              <label><br />
              <input name="date_end" id="date_end" class="date-pick" value="To" readonly="readonly" style="width:130px"/>
              <br />
              </label>
            </p>
            <p align="center">
              <input type="hidden" value="list" name="type" />
              <input type="submit" name="bt_search" value="" style="background:url(images/btn_search_09.png);border:0px;width:80px;height:23px;cursor:pointer" />&nbsp;<input type="button" name="bt_search" value="" style="background:url(images/btn_clear.png);border:0px;width:80px;height:23px;cursor:pointer" onclick="clear_data()" />
            </p>
          </form>
        </div>
        <div class="bottom_quicklink"></div>
      </div>
      <span id="ctl00_leftContentPlaceHolder_ContentAll_frmViewContent_lblPageContent"> </span><span id="ctl00_leftContentPlaceHolder_ContentAll_frmViewContent_lblPageContent2"></span> </div>
  </div>
  <!-- footer -->
  <div id="Footer">
  <div id="Footer_Left"><img src="images/FooterLeft_61.png" /></div>
  <div id="Footer_Right">
    <p class="Footer_RightIcon"><img src="images/Footer_56.png" /></p>
    <p class="Footer_Right"><a href="#">Golf Schedule</a> |</p>
    <p class="Footer_Right"><a href="worldgolfnetwork_memberdir.php">Member Director</a> |</p>
    <p class="Footer_Right"><a href="worldgolfnetwork.php?act=4">Franchise Opportunities</a> |</p>
    <p class="Footer_Right"><a href="worldgolfnetwork_contact.php">Contact Us</a> |</p>
    <p class="Footer_Right"><a href="worldgolfnetwork.php?act=8">Privacy</a> |</p>
    <p class="Footer_Right"><a href="worldgolfnetwork.php?act=10">Help</a> |</p>
    <p class="Footer_Right"><a href="#">Site Map</a></p>
  </div>
</div>
<div id="CopyRight">
  <p class="CopyRight">&copy; Copyright 2009 by World Golf Network.All Right Reserved. </p>
</div>
<script src="http://www.google-analytics.com/urchin.js" type="text/javascript">
</script>
<script type="text/javascript">
try {
_uacct = "UA-8450140-11";
urchinTracker();
} catch(err) {}</script>
  <!-- footer -->
</div>
</body>
</html>
<script language="javascript">
function clear_data(){
	document.getElementById("txt_event_title").value= "Type event name";
	document.getElementById("cbo_city").options[0].selected = "true";
	document.getElementById("date_start").value= "From";
	document.getElementById("date_end").value= "To";
}
</script>
