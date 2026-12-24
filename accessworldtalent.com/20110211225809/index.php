<HTML>
<HEAD>
<TITLE>Access World Talent</TITLE>
<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=iso-8859-1">
<style>
.txtbox
{
    BACKGROUND-COLOR: #FEFEFE;
    BORDER-RIGHT: #18316B 1px solid;
    BORDER-TOP: #18316B 1px solid;
    FONT-SIZE: 10px;
    BORDER-LEFT: #18316B 1px solid;
    COLOR: #051048;
	background-image:url(images/layout_02_041.jpg);
    BORDER-BOTTOM: #18316B 1px solid;
    FONT-FAMILY: Verdana, Arial, Helvetica, sans-serif;
	height:18px;
</style>

<link href="includes/css/common.css" rel="stylesheet" type="text/css">
<script language="javascript" src="includes/js/ajax.js">
</script>
<script language="javascript" src="includes/js/common.js">
</script>
<script type="text/javascript" src="includes/models_Actors/img_gallery1/Index_motiongallery.js"></script>

<script language="javascript" src="includes/js/register.js">
</script>
<script language="javascript" src="includes/js/submit_casting.js">
</script>
<script language="javascript" src="includes/js/career_register.js">
</script>

<style type="text/css">

/*Example CSS for the two demo scrollers*/

#pscroller1{
width: 250px;
height: 175px;
padding: 5px;
}

#pscroller2{
width: 350px;
height: 20px;
border: 1px solid black;
padding: 3px;
}

#pscroller2 a{
text-decoration: none;
}

.fcasting
{ 
	width: 350px;
	height: 175px;
	padding: 3px;
}
</style>

<script type="text/javascript">
/*Example message arrays for the two demo scrollers*/
function wOpen(id)
{
	if(id==1)
	{
		window.open("nbc.php","Image","width=555,height=670 scrollbars=yes");
	}
	if(id==2)
	{
		window.open('affinity.php','Image','width=655,height=650,scrollbars=yes');
	}
	if(id==3)
	{
		window.open('maxim.php','Image','width=750,height=610 scrollbars=yes');
	}
	if(id==4)
	{
		window.open('far.php','Image','width=590,height=610 scrollbars=yes')
	}
	if(id==5)
	{
		window.open('mtv.php','Image','width=715,height=680');
	}
	if(id==6)
	{
		window.open('abc.php','Image','width=530,height=530');
	}
	if(id==7)
	{
		window.open('amo.php','Image','width=520,height=380');
	}
}



var pausecontent=new Array()
pausecontent[0]='<a href="#" onclick="wOpen(1)"><img src="images/nbc.jpg" border="0" height="166"></a>'
pausecontent[1]='<a href="#" onclick="wOpen(2)"><img src="images/affinity.jpg" border="0" width="190" height="167"></a>'
pausecontent[2]='<a href="#" onclick="wOpen(3)"><img src="images/maxim.jpg" border="0" ></a>'
pausecontent[3]='<a href="#" onclick="wOpen(4)"><img src="images/far.jpg" border="0" ></a>'
pausecontent[4]='<a href="#" onclick="wOpen(5)"><img src="images/fe_casting4.gif" height="167" border="0"></a>'
pausecontent[5]='<a href="#" onclick="wOpen(6)"><img src="images/fe_casting5.jpg" height="167" border="0"></a>'
pausecontent[6]='<a href="#" onclick="wOpen(7)"><img src="images/fe_casting2.jpg" border="0"></a>'
</script>

<script type="text/javascript">

/***********************************************
* Pausing up-down scroller- © Dynamic Drive (www.dynamicdrive.com)
* This notice MUST stay intact for legal use
* Visit http://www.dynamicdrive.com/ for this script and 100s more.
***********************************************/

function pausescroller(content, divId, divClass, delay){
this.content=content //message array content
this.tickerid=divId //ID of ticker div to display information
this.delay=delay //Delay between msg change, in miliseconds.
this.mouseoverBol=0 //Boolean to indicate whether mouse is currently over scroller (and pause it if it is)
this.hiddendivpointer=1 //index of message array for hidden div
document.write('<div id="'+divId+'" class="'+divClass+'" style="position: relative; overflow: hidden"><div class="innerDiv" style="position: absolute; width: 100%" id="'+divId+'1" align="center">'+content[0]+'</div><div class="innerDiv" style="position: absolute; width: 100%; visibility: hidden" id="'+divId+'2" align="center">'+content[1]+'</div></div>')
var scrollerinstance=this
if (window.addEventListener) //run onload in DOM2 browsers
window.addEventListener("load", function(){scrollerinstance.initialize()}, false)
else if (window.attachEvent) //run onload in IE5.5+
window.attachEvent("onload", function(){scrollerinstance.initialize()})
else if (document.getElementById) //if legacy DOM browsers, just start scroller after 0.5 sec
setTimeout(function(){scrollerinstance.initialize()}, 100)
}

// -------------------------------------------------------------------
// initialize()- Initialize scroller method.
// -Get div objects, set initial positions, start up down animation
// -------------------------------------------------------------------

pausescroller.prototype.initialize=function(){
this.tickerdiv=document.getElementById(this.tickerid)
this.visiblediv=document.getElementById(this.tickerid+"1")
this.hiddendiv=document.getElementById(this.tickerid+"2")
this.visibledivtop=parseInt(pausescroller.getCSSpadding(this.tickerdiv))
//set width of inner DIVs to outer DIV's width minus padding (padding assumed to be top padding x 2)
this.visiblediv.style.width=this.hiddendiv.style.width=this.tickerdiv.offsetWidth-(this.visibledivtop*2)+"px"
this.getinline(this.visiblediv, this.hiddendiv)
this.hiddendiv.style.visibility="visible"
var scrollerinstance=this
document.getElementById(this.tickerid).onmouseover=function(){scrollerinstance.mouseoverBol=1}
document.getElementById(this.tickerid).onmouseout=function(){scrollerinstance.mouseoverBol=0}
if (window.attachEvent) //Clean up loose references in IE
window.attachEvent("onunload", function(){scrollerinstance.tickerdiv.onmouseover=scrollerinstance.tickerdiv.onmouseout=null})
setTimeout(function(){scrollerinstance.animateup()}, this.delay)
}


// -------------------------------------------------------------------
// animateup()- Move the two inner divs of the scroller up and in sync
// -------------------------------------------------------------------

pausescroller.prototype.animateup=function(){
var scrollerinstance=this
if (parseInt(this.hiddendiv.style.top)>(this.visibledivtop+5)){
this.visiblediv.style.top=parseInt(this.visiblediv.style.top)-5+"px"
this.hiddendiv.style.top=parseInt(this.hiddendiv.style.top)-5+"px"
setTimeout(function(){scrollerinstance.animateup()}, 50)
}
else{
this.getinline(this.hiddendiv, this.visiblediv)
this.swapdivs()
setTimeout(function(){scrollerinstance.setmessage()}, this.delay)
}
}

// -------------------------------------------------------------------
// swapdivs()- Swap between which is the visible and which is the hidden div
// -------------------------------------------------------------------

pausescroller.prototype.swapdivs=function(){
var tempcontainer=this.visiblediv
this.visiblediv=this.hiddendiv
this.hiddendiv=tempcontainer
}

pausescroller.prototype.getinline=function(div1, div2){
div1.style.top=this.visibledivtop+"px"
div2.style.top=Math.max(div1.parentNode.offsetHeight, div1.offsetHeight)+"px"
}

// -------------------------------------------------------------------
// setmessage()- Populate the hidden div with the next message before it's visible
// -------------------------------------------------------------------

pausescroller.prototype.setmessage=function(){
var scrollerinstance=this
if (this.mouseoverBol==1) //if mouse is currently over scoller, do nothing (pause it)
setTimeout(function(){scrollerinstance.setmessage()}, 100)
else{
var i=this.hiddendivpointer
var ceiling=this.content.length
this.hiddendivpointer=(i+1>ceiling-1)? 0 : i+1
this.hiddendiv.innerHTML=this.content[this.hiddendivpointer]
this.animateup()
}
}

pausescroller.getCSSpadding=function(tickerobj){ //get CSS padding value, if any
if (tickerobj.currentStyle)
return tickerobj.currentStyle["paddingTop"]
else if (window.getComputedStyle) //if DOM2
return window.getComputedStyle(tickerobj, "").getPropertyValue("padding-top")
else
return 0
}

</script>

<link rel="stylesheet" href="includes/models_Actors/img_gallery1/Index_gallery_style.css" type="text/css"  />
</HEAD>

<!-- Piwik -->
<a href="http://piwik.org" title="Web analytics" onClick="window.open(this.href);return(false);">
<script type="text/javascript">
var pkBaseURL = (("https:" == document.location.protocol) ? "https://accessworldtalent.com/analytics/" : "http://accessworldtalent.com/analytics/");
document.write(unescape("%3Cscript src='" + pkBaseURL + "piwik.js' type='text/javascript'%3E%3C/script%3E"));
</script><script type="text/javascript">
piwik_action_name = '';
piwik_idsite = 1;
piwik_url = pkBaseURL + "piwik.php";
piwik_log(piwik_action_name, piwik_idsite, piwik_url);
</script>
<object><noscript><p>Web analytics <img src="http://accessworldtalent.com/analytics/piwik.php?idsite=1" style="border:0" alt=""/></p></noscript></object></a>
<!-- End Piwik Tag --> 

<BODY BGCOLOR=#111111 oncontextmenu='return false' LEFTMARGIN=0 TOPMARGIN=0 MARGINWIDTH=0 MARGINHEIGHT=0
scrollbar-face-color: #36243A >
<!-- ImageReady Slices (layout.psd) -->
<TABLE WIDTH=1002 BORDER=0 CELLPADDING=0 CELLSPACING=0>
	<TR>
		<TD ROWSPAN=7>
			<!-- <IMG SRC="images/layout_01.jpg" WIDTH=107 HEIGHT=1194 ALT=""> --></TD>
		<TD COLSPAN=3>
			<TABLE WIDTH=785 BORDER=0 CELLPADDING=0 CELLSPACING=0>
<TR>
	<TD ROWSPAN=3>
		<a href="index.php"><IMG SRC="images/logo1.jpg" ALT="" border=0></a></TD>
	<TD COLSPAN=6 background="images/layout_02_02.jpg" WIDTH=459 HEIGHT=64 ALT="" align="right">
		<table border="0" width="70%">
		<tr>
		<td align="right" style="padding-top:10px;" colspan="2">
		<div style="float:left; width:100px; margin:5px 0 0 0;">
		<!-- begin Genbook badge -->
		<script src="http://www.genbook.com/bookings/booknowjstag.action?id=30086698&bookingSourceId=1000"></script>
		<noscript><a href="http://www.genbook.com/bookings/slot/reservation/30086698?bookingSourceId=1000"><img src="http://www.genbook.com/bookings/images/booknow.gif" width="100" height="34" alt="Make an Online Appointment" border="0"/></a> <br/><a href="http://www.genbook.com" style="font-size:10px;">Online appointment scheduling by Genbook</a></noscript>
		<!-- end Genbook badge --> 
		</div>
		<div>
		<a href="http://www.bbb.org/denver/business-reviews/60569-00/access-world-talent-90012981" target="_blank">
		<img src="http://www.justgoodbusiness.biz/logoonline/getimage.php?bid=90012981&c=blue&h=1" width="140" height="45" border="0" title="Click to verify BBB accreditation and to see a BBB report." alt="Click to verify BBB accreditation and to see a BBB report." oncontextmenu="alert('Use without permission is prohibited. The BBB Accreditation seal is a trademark of the Council of Better Business Bureaus, Inc.'); return false;" /></a>
		</div>
		</td>
		<!--
			<td align="center" style="padding-top:10px;"><a href="http://accessworldtalent.blogspot.com/" class="anchorBrown"><img src="images/blog_img.png" border="0" /><br><b>BLOG</b></a></td>
			<td ><a target="_blank" href="http://www.bbbonline.org/cks.asp?id=1080717154857"><img
title="Click to verify BBB accreditation and to see a BBB report." border=0 src="images/bbbsealO2.gif" alt="Click to verify BBB accreditation and to see a BBB report." oncontextmenu="alert('Use
without permission is prohibited. The BBB Accredited Business seal is a trademark of the Council of Better Business Bureaus, Inc.'); return false;" /></a>
			</td>-->
			<td width="100"><a href="https://www.scanalert.com/RatingVerify?ref=www.accessworldtalent.com"><IMG
		width="94" height="54" border="0" src="//images.scanalert.com/meter/www.accessworldtalent.com/13.gif"	alt="HACKER SAFE certified sites prevent over 99.9% of hacker crime." oncontextmenu="alert('Copying Prohibited by Law - HACKER SAFE is a Trademark of ScanAlert'); return false;"></a>
			</td>
		</tr>
		</table>		
	</TD>
</TR>
<TR>
<td colspan="6" valign="top">
<form name="login_form" method="post" action="index.php" onsubmit="return login();">
	<TABLE BORDER=0 CELLPADDING=0 CELLSPACING=0>
		<tr>
		<TD>
			<IMG SRC="images/layout_02_03.jpg" WIDTH=39 HEIGHT=27 ALT=""></TD>
		<TD WIDTH=129 HEIGHT=27 ALT=""><input type="text"  name="txt_user" id="txt_user" value="" class="txtbox" size=22></TD>
		<TD>
			<IMG SRC="images/layout_02_05.jpg" WIDTH=77 HEIGHT=27 ALT=""></TD>
		<TD  WIDTH=134 HEIGHT=27 ALT="" >&nbsp;<input type="password"name="txt_pass" id="txt_pass" size=22 class="txtbox"></TD>
		<TD>
			<input type="image" SRC="images/layout_02_07.jpg" WIDTH=62 HEIGHT=27 ALT=""></TD>
		<TD>
			<IMG SRC="images/layout_02_08.jpg" WIDTH=18 HEIGHT=27 ALT=""></TD>
	</TR>
	<tr>
	   <td></td>
	   <td></td>
	   <td></td>
	   <td><!--<a href="forgotpassword.php"><IMG border=0 SRC="images/forget.jpg" WIDTH=110 HEIGHT=27 ALT=""></a> --></td>
	</tr>
	</table>
	</form>
</td>
</tr>	
<TR>
	<TD COLSPAN=6>
		<IMG SRC="images/layout_02_09.jpg" WIDTH=459 HEIGHT=18 ALT=""></TD>
</TR>
</TABLE>		
		</TD>
		<TD ROWSPAN=7>
			<!-- <IMG SRC="images/layout_03.jpg" WIDTH=110 HEIGHT=1194 ALT=""> --></TD>
	</TR>
		<TR>
	<TD COLSPAN=3>

	<OBJECT classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000"
 codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,0,0"
 WIDTH="783" HEIGHT="239" id="Banner" ALIGN="">
 <PARAM NAME=movie VALUE="Banner final.swf"> <PARAM NAME=quality VALUE=high> <PARAM NAME=bgcolor VALUE=#FFFFFF> <EMBED src="Banner final.swf" quality=high bgcolor=#FFFFFF  WIDTH="783" HEIGHT="239" NAME="Banner" ALIGN=""
 TYPE="application/x-shockwave-flash" PLUGINSPAGE="http://www.macromedia.com/go/getflashplayer"></EMBED>
</OBJECT>
<!-- 
		<IMG SRC="images/layout_04.jpg" WIDTH=785 HEIGHT=238 ALT="" usemap="#Map2" border=0> --></TD>
</TR>
<TR>
	<TD COLSPAN=3>
		<IMG SRC="images/1_05.jpg" WIDTH=785 HEIGHT=40 ALT="" usemap="#Map" border=0></TD>
</TR>	<TR>
		<TD COLSPAN=2>
		<OBJECT classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000"
 codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,0,0"
 WIDTH="391" HEIGHT="294" id="Banner" ALIGN="">
 <PARAM NAME=movie VALUE="Apply now final.swf"> <PARAM NAME=quality VALUE=high> <PARAM NAME=bgcolor VALUE=#FFFFFF> <EMBED src="Apply now final.swf" quality=high bgcolor=#FFFFFF  WIDTH="391" HEIGHT="294" NAME="Banner" ALIGN=""
 TYPE="application/x-shockwave-flash" PLUGINSPAGE="http://www.macromedia.com/go/getflashplayer"></EMBED>
</OBJECT>
			<!-- <IMG SRC="images/layout_06.jpg" WIDTH=391 HEIGHT=294 ALT="" usemap="#Map3" border=0> -->
			</TD>
		<!--<TD valign="top">
			 <TABLE WIDTH=391 BORDER=0 CELLPADDING=0 CELLSPACING=0>
				 <TR>
					<TD COLSPAN=3>
						<IMG SRC="images/layout_07_01.jpg" WIDTH=394 HEIGHT=8 ALT=""></TD>
				</TR>
				<TR>
					<TD COLSPAN=2>
						<IMG SRC="images/layout_07_02.jpg" WIDTH=276 HEIGHT=38 ALT=""></TD>
					<TD>
						<IMG SRC="images/layout_07_03.jpg" WIDTH=118 HEIGHT=38 ALT=""></TD>
				</TR> 
				<TR> -->
<!-- 				 <TD background="images/layout_07_04.jpg" WIDTH=246 HEIGHT=248 ALT="" valign="top">
 -->					<TD ALT="" valign="top" background="images/layout_07_new.jpg">
							<table align="left" border=0 cellpadding="5">
								<tr>
									<td colspan="2"><img src="images/success_stories_new.jpg"></td>
								</tr>
								<tr>
									<td></td>
									<td class="success_stories" width="360" valign="top">

																						<a href="design.php?menu=models_actors&page=story" class="anchorBrown"><img src="includes/models_Actors/talent_thumb_photos/chrisb120101206_042746.jpg" border=0 align=left></a>&nbsp;&nbsp;
													"Hey Jane, 
Wanted to say thank you for your help so far, we have just started working together and I am already getting going in the industry. From the get-go yourself and your team have been very nice and very assertive for finding me a agency to work with in 											<BR><BR><a href="design.php?menu=models_actors&page=story" class="anchorBrown">Click to See More...</a>							
																			</td>
								</tr>
							</table>
					</TD>
					<!-- <TD COLSPAN=2>
						<IMG SRC="images/layout_07_05.jpg" WIDTH=148 HEIGHT=248 ALT=""></TD>
				</TR>
				 <TR>
					<TD>
						<IMG SRC="images/spacer1.gif" WIDTH=246 HEIGHT=1 ALT=""></TD>
					<TD>
						<IMG SRC="images/spacer1.gif" WIDTH=30 HEIGHT=1 ALT=""></TD>
					<TD>
						<IMG SRC="images/spacer1.gif" WIDTH=118 HEIGHT=1 ALT=""></TD>
				</TR> 
			</TABLE>
			
			</TD> -->
	</TR>
	<TR>
		<!-- <TD background="images/layout_08_new.jpg" valign="top" height="243">
			<TABLE  BORDER=0 CELLPADDING=0 CELLSPACING=0>
			<TR height="57">
				<TD COLSPAN=3></TD>
			</TR>
			<tr>
				<td width="35"></td> -->
						<td background="images/box.png"  height="248" >
				<table border="0" height="230">
				<tr >
					<td width="20"></td>
					<td valign="top" align="center">
						 <object classid="clsid:d27cdb6e-ae6d-11cf-96b8-444553540000" codebase="http://fpdownload.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=8,0,0,0" width="235" height="205" id="exhibition-stand" align="top" > 
						   <param name="allowScriptAccess" value="sameDomain" /> 
						   <param name="movie" value="sltplayer41.swf" /> 
						   <param name="quality" value="high" /> 
						   <param name="bgcolor" value="#ffffff" /> 
						   <param name="FlashVars" value="file=events_photos/Chris20071116_080026.flv" /> 
						   <embed src="sltplayer41.swf" FlashVars="file=events_photos/Chris20071116_080026.flv" quality="high" bgcolor="#ffffff" width="235" height="205" name="56kbps_Stream" align="top" allowScriptAccess="sameDomain" type="application/x-shockwave-flash" pluginspage="http://www.macromedia.com/go/getflashplayer" /> 
						</object> 
						<a href="videos.php" class="anchorBrown">More Videos</a>
					</td>
					<td width="20"></td>
				</tr>
				</table>
					<!-- <script type="text/javascript">
									//new pausescroller(name_of_message_array, CSS_ID, CSS_classname, pause_in_miliseconds)
									new pausescroller(pausecontent, "pscroller1", "fcasting", 3000)
									//new pausescroller(pausecontent2, "pscroller2", "someclass", 2000)
								</script> -->
				<!-- </td>
				<td></td>
			</tr>
			</table> -->
				<!-- <TABLE WIDTH=305 BORDER=0 CELLPADDING=0 CELLSPACING=0>
				<TR>
					<TD COLSPAN=3>
						<IMG SRC="images/layout_08_01.jpg" WIDTH=305 HEIGHT=75 ALT=""></TD>
				</TR>
				<TR>
					<TD class="featureleft" WIDTH=12  ALT=""></TD>
					 <TD background="images/layout_08_03.jpg" WIDTH=281 ALT=""> 
						<table align="center" cellspacing=0 cellpadding=0 border="0">
						<tr>
							<td>	
								<script type="text/javascript">
									//new pausescroller(name_of_message_array, CSS_ID, CSS_classname, pause_in_miliseconds)
									new pausescroller(pausecontent, "pscroller1", "fcasting", 3000)
									//new pausescroller(pausecontent2, "pscroller2", "someclass", 2000)
								</script>
							</td>
						</tr>
						</table>
					
					</TD>
					<TD class="featureright"  WIDTH=12  ALT=""></TD>
				</TR>
				<TR>
					<TD COLSPAN=3>
						<IMG SRC="images/layout_08_05.jpg" WIDTH=305 HEIGHT=19 ALT=""></TD>
				</TR>
			</TABLE>	 -->	
		</TD>
		<TD COLSPAN=2>
		<TABLE WIDTH=480 BORDER=0 CELLPADDING=0 CELLSPACING=0>
			<TR>
				<TD colspan="5">
					<IMG SRC="images/layout_09_01.jpg" WIDTH=480 HEIGHT=49 ALT=""></TD>
			</TR>
			<TR>
				<TD bgcolor="#545454" >
				

					<table border=0 cellpadding="0" cellspacing="0" width="480">
						<tr>
							<td bgcolor="#111111" width="3"></td>
							<td width="10"></td>
							<td align="left"  height="160" valign="middle" >
							<table border=0 cellpadding="0" cellspacing="0" width="450" bgcolor="#545454">
							<tr>
							<td valign="middle">
								<iframe src ="talent_photos.php" frameborder="0"  vspace="0"  hspace="0"  marginwidth="0"  marginheight="0" width="100%" height="155" scrolling="auto" noresize style="background-color:#111111;"></iframe>
								</td>
							</tr>
							</table>
						</td>
						<td width="10"></td>
						<td bgcolor="#111111" width="5"></td>
						</tr>
						</table>	
				</TD>
			</TR>
			<TR>
				<TD colspan="5" valign="top"><IMG SRC="images/layout_09_03_new.jpg" WIDTH=480 HEIGHT=23 ALT=""></TD>
			</TR>
		</TABLE>
		</TD>
	</TR>
	
	<TR>
		<TD COLSPAN=3>
		<TABLE WIDTH=785 BORDER=0 CELLPADDING=0 CELLSPACING=0>
			<TR>
				<TD>
					<IMG SRC="images/layout_10_01.jpg" WIDTH=261 HEIGHT=29 ALT=""></TD>
				<TD>
					<IMG SRC="images/layout_10_02.jpg" WIDTH=260 HEIGHT=29 ALT=""></TD>
				<TD>
					<IMG SRC="images/layout_10_03.jpg" WIDTH=264 HEIGHT=29 ALT=""></TD>
			</TR>
			<TR>
				<TD>
					<TABLE WIDTH=261 BORDER=0 CELLPADDING=0 CELLSPACING=0>
						<TR>
							<TD>
								<IMG SRC="images/layout_10_04_new_01.jpg" WIDTH=21 HEIGHT=15 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_04_new_02.jpg" WIDTH=223 HEIGHT=15 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_04_new_03.jpg" WIDTH=17 HEIGHT=15 ALT=""></TD>
						</TR>
						<TR>
							<TD>
								<IMG SRC="images/layout_10_04_new_04.jpg" WIDTH=21 HEIGHT=173 ALT=""></TD>
							<TD background="images/layout_10_04_new_05.jpg" WIDTH=223 HEIGHT=173 ALT="" align="left"  valign="top">
							<a href="design.php?menu=clients_agents&featured=1" ><img src="images/exits_logo1.jpg" width="192" height="96" border="0"></a>
							<BR><span class="small_font">EXIST Model Management is a boutique agency based in Denver, CO while working with and placing models in such major markets as New York, Los Angeles.... <a href="design.php?menu=clients_agents&featured=1" class="anchorBrown">
							<font color="#FFFFFF">Read More...</font></a>
							</TD>
							<TD>
								<IMG SRC="images/layout_10_04_new_06.jpg" WIDTH=17 HEIGHT=173 ALT=""></TD>
						</TR>
						<TR>
							<TD>
								<IMG SRC="images/layout_10_04_new_07.jpg" WIDTH=21 HEIGHT=21 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_04_new_08.jpg" WIDTH=223 HEIGHT=21 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_04_new_09.jpg" WIDTH=17 HEIGHT=21 ALT=""></TD>
						</TR>
					</TABLE>
				</TD>
				<TD>
				<a href="design.php?menu=models_actors&show=search">
					<IMG SRC="images/layout_10_05.jpg" WIDTH=260 HEIGHT=209 ALT="" border=0></a></TD>
				<TD>
						<TABLE WIDTH=264 BORDER=0 CELLPADDING=0 CELLSPACING=0>
						<TR>
							<TD>
								<IMG SRC="images/layout_10_06_01.jpg" WIDTH=25 HEIGHT=16 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_06_02.jpg" WIDTH=220 HEIGHT=16 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_06_03.jpg" WIDTH=19 HEIGHT=16 ALT=""></TD>
						</TR>
						<TR>
							<TD>
								<IMG SRC="images/layout_10_06_04.jpg" WIDTH=25 HEIGHT=172 ALT=""></TD>
							<TD background="images/layout_10_06_05.jpg" WIDTH=220 HEIGHT=172 ALT="" valign="top" align="left">
																
								<a href="design.php?menu=models_actors&story=1" class="anchorBrown"><img src="includes/models_Actors/talent_thumb_photos/ss23920101005_023305.jpg" class="photo_border" style="float:left"></a>
																	
								<p align="justify" class="small_font"><font color="#111111">"I signed with Access a few months ago specifically looking for exposure in sports related TV connections as well as the opportunity to work with new innovative photographers to help build my portfolio which is </font>
								<a href="design.php?menu=models_actors&story=1" class="anchorBrown"><font color="white" align="right">Click Here to View</font></a>
																							</TD>
							<TD>
								<IMG SRC="images/layout_10_06_06.jpg" WIDTH=19 HEIGHT=172 ALT=""></TD>
						</TR>
						<TR>
							<TD>
								<IMG SRC="images/layout_10_06_07.jpg" WIDTH=25 HEIGHT=21 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_06_08.jpg" WIDTH=220 HEIGHT=21 ALT=""></TD>
							<TD>
								<IMG SRC="images/layout_10_06_09.jpg" WIDTH=19 HEIGHT=21 ALT=""></TD>
						</TR>
						
					</TABLE>
					
				</TD>
			</TR>
			 <TR>
				<TD colspan="3" height="2"></TD>
			</TR>
			<TR>
				<TD colspan="3" align="center"><img src="images/home-page_13.jpg">
				<IFRAME class="iframe1" scrolling="no" src="scroll_script.php" name="frame" width="770" height="167" frameborder="0" allowtransparency="true" background="bg_new5.jpg"></iframe></TD>
			</TR>
			<TR>
				<TD colspan="3" height="2"></TD>
			</TR> 
		</TABLE>
		
		</TD>
	</TR>
<TR>
		<TD COLSPAN=3>
			<IMG SRC="images/layout_11.jpg" WIDTH=785 HEIGHT=45 ALT=""></TD>
	</TR>
	<TR>
		<TD>
			<IMG SRC="images/spacer.gif" WIDTH=107 HEIGHT=1 ALT=""></TD>
		<TD>
			<IMG SRC="images/spacer.gif" WIDTH=305 HEIGHT=1 ALT=""></TD>
		<TD>
			<IMG SRC="images/spacer.gif" WIDTH=86 HEIGHT=1 ALT=""></TD>
		<TD>
			<IMG SRC="images/spacer.gif" WIDTH=394 HEIGHT=1 ALT=""></TD>
		<TD>
			<IMG SRC="images/spacer.gif" WIDTH=110 HEIGHT=1 ALT=""></TD>
</TR>
<map name="Map">
  <area shape="rect" coords="44,7,180,35" href="design.php?menu=models_actors" target="_self" border=0>
  <area shape="rect" coords="186,5,350,35" href="design.php?menu=clients_agents" target="_self" border=0>
  <area shape="rect" coords="354,3,431,35" href="company.php?content=events" target="_self" border=0>
  <area shape="rect" coords="435,6,507,35" href="design.php?menu=careers" target="_self" border=0>
  <area shape="rect" coords="513,4,650,36" href="design.php?menu=casting_directors" target="_self" border=0>
  <area shape="rect" coords="660,5,770,35" href="design.php?menu=photographers" target="_self" border=0>
</map>
<map name="Map2">
  <area shape="rect" coords="483,198,540,223" href="company.php" target="_self" border=0>
  <area shape="rect" coords="549,199,601,224" href="contact.php" target="_self" border=0>
  <area shape="rect" coords="608,199,712,224" href="javascript:loadDefault('submit_casting','castingDirectors','SUBMIT A CASTING');" border=0>
  <area shape="rect" coords="721,201,764,223" href="index.php" target="_self" border=0>
</map>
<map name="Map3">
  <area shape="rect" coords="210,243,340,285" href="javascript:popWindow('http://accessworldtalent.com/apply_now1.php', 'ApplyNow')" border=0>
</map>	
</TABLE>
<!-- End ImageReady Slices -->
</BODY>
</HTML>
