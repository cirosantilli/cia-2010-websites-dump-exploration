<!DOCTYPE html 
     PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"
     "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<title>Hostectory: Registration</title>
<script type="text/javascript" src="http://www.hostectory.com/templates/default/javascriptheader.js"></script>
<meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1" />
<link rel="stylesheet" type="text/css" href="http://www.hostectory.com/templates/styles/hostectory.css">
<link rel="stylesheet" type="text/css" href="http://www.hostectory.com/templates/styles/buttons.css">
<link rel="stylesheet" href="http://www.hostectory.com/templates/styles/default.css" type="text/css" />
<link rel="alternate" type="application/rss+xml" title="Hostectory" href="http://www.hostectory.com/rssfeed.php" />


</head>

<body>
<TABLE width=840 align=center cellpadding=0 cellspacing=0 border=0>
<TR>
	<TD align=left width=30%>
	<a href="http://www.hostectory.com"><img src="http://www.hostectory.com/templates/images_default/logo.gif" alt="Hostectory" /></a>
	</TD>
	<TD align=right width=70% valign=middle>

	<div style="float: right; text-align: right;">
			<div class="login">
	<form action="http://www.hostectory.com/index.php?action=userlogin&amp;filled=1" method="post">
	<input type="text" name="username" size="10" value="username" onfocus="this.value=''" /> <input type="password" name="userpassword" size="10" value="" onfocus="this.value=''" /> <input type="submit" value="Login" class="button" />
	<br /><a href="http://www.hostectory.com/register.php">Register</a> <font face="Lucida Sans Unicode" size=1>|</font> <a href="http://www.hostectory.com/index.php?action=userlogin">Forgot Password</a>&nbsp;
	</form>
	</div>
			</div>

	</TD>
</TR>
</TABLE>
<div class="main">


<TABLE width=840 align=center cellpadding=0 cellspacing=0 border=0>
<TR>
	<TD><TABLE width=100% cellpadding=6 cellspacing=0 border=0 align=center bgcolor="#CCCCCC">
<TR>
	<TD align=left><div class="nav">
<a href="http://www.hostectory.com">Hostectory</a> &#187; 
<!-- END ELEMENT -->
Registration
</div></TD>
	<TD align=right><!-- Put anything useful here --></TD>
</TR>
</TABLE>
<P></P>

<p class=smalldark><span class="important"><font color="#CC0000"></font></span></p>

<p class=newsmall>Please supply the following info in order to create your account:</p>

<form action="http://www.hostectory.com/register.php?filled=1" method="post">
<table cellpadding=2 cellspacing=6 border=0>

<tr>
 <td class="newsmall"><span class="labels">Username:</span></td>
 <td class="optionscolumn"><input type="text" name="name" class="required" size="30" value="" maxlength="20" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">E-Mail:</span></td>
 <td class="optionscolumn"><input type="text" name="email" class="required" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Password</span></td>
 <td class="optionscolumn"><input type="password" name="password" class="required" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Confirm password (re-type):</span></td>
 <td class="optionscolumn"><input type="password" name="passconfirm" class="required" size="30" value="" /></td>
</tr>

<tr>
 <td class="newsmall"><span class="labels">Accept e-mails from site administrator?</span></td>
 <td class="optionscolumn"><select name="allowemail"><option value="yes" selected="selected">yes</option><option value="no">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Allow e-mails from other users?</span></td>
 <td class="optionscolumn"><select name="allowuseremail"><option value="yes">yes</option><option value="no" selected="selected">no</option></select></td> 
</tr>
<tr>
 <td class="newsmall"><span class="labels">Receive e-mail notification of all new links added to the directory?</span></td>
 <td class="optionscolumn"><select name="notifyoflinks"><option value="yes">yes</option><option value="no" selected="selected">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Notify of links matching keywords:</span><br />Type keywords separated by commas. You'll be notified via email once a day of new matching links.</td>
 <td class="optionscolumn"><input type="text" name="notifykeywords" value="" size="30" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Notify of Trader Ratings:</span></td>
 <td class="optionscolumn"><select name="notifytrader"><option value="all">all</option><option value="negative">negative</option><option value="none">none</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">E-mail notification for new personal guestbook posts?</span></td>
 <td class="optionscolumn"><select name="guestnotify"><option value="yes" selected="selected">yes</option><option value="no">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Automatically subscribe to comments thread of all links you submit?</span></td>
 <td class="optionscolumn"><select name="autosubscribe"><option value="yes">yes</option><option value="no" selected="selected">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Automatically subscribe to all threads you post in?</span></td>
 <td class="optionscolumn"><select name="autosubscribepost"><option value="yes">yes</option><option value="no" selected="selected">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Subscription Notification Frequency:</span></td>
 <td class="optionscolumn"><select name="notifymethod"><option value="instant" selected="selected">instant</option><option value="digest">daily digest</option><option value="weekly"></option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Time Zone:</span></td>
 <td class="optionscolumn"><select name="timezone">
<option value="-12">GMT-12</option><option value="-11">GMT-11</option><option value="-10">GMT-10</option><option value="-9">GMT-9</option><option value="-8" selected="selected">GMT-8</option><option value="-7">GMT-7</option><option value="-6">GMT-6</option><option value="-5">GMT-5</option><option value="-4">GMT-4</option><option value="-3.5">GMT-3.5</option><option value="-3">GMT-3</option><option value="-2">GMT-2</option><option value="-1">GMT-1</option><option value="0">GMT</option><option value="1">GMT+1</option><option value="2">GMT+2</option><option value="3">GMT+3</option><option value="3.5">GMT+3.5</option><option value="4">GMT+4</option><option value="4.5">GMT+4.5</option><option value="5">GMT+5</option><option value="5.5">GMT+5.5</option><option value="5.75">GMT+5.75</option><option value="6">GMT+6</option><option value="6.5">GMT+6.5</option><option value="7">GMT+7</option><option value="8">GMT+8</option><option value="9">GMT+9</option><option value="9.5">GMT+9.5</option><option value="10">GMT+10</option><option value="11">GMT+11</option><option value="12">GMT+12</option><option value="13">GMT+13</option>
</select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Make me login again every:</span></td>
 <td class="optionscolumn">
 <select name="cookieduration"><option value="0">session</option><option value="21600">six hours</option><option value="86400">one day</option><option value="604800">one week</option><option value="2592000">one month</option><option value="31536000" selected="selected">one year</option></select>
 </td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Accept instant messages from:</span></td>
 <td class="optionscolumn"><select name="acceptims"><option value="none" selected="selected">no one</option><option value="buddies">buddies only</option><option value="all">everyone</option></select></td>
</tr>

<tr>
 <td class="newsmall"><span class="labels">Location</span></td>
 <td class="optionscolumn"><input type="text" name="location" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Homepage:</span></td>
 <td class="optionscolumn"><input type="text" name="homepage" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Occupation:</span></td>
 <td class="optionscolumn"><input type="text" name="occupation" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Biography</span></td>
 <td class="optionscolumn"><textarea name="bio" rows="5" cols="45"></textarea></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Interests:</span></td>
 <td class="optionscolumn"><input type="text" name="interests" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Personal Blog RSS Feed:</span><br />A link to your latest blog will appear by your posts.</td>
 <td class="optionscolumn"><input type="text" name="blogrss" size="30" value="" /></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Instant Messanger Handles:</span></td>
 <td class="optionscolumn">
AIM: <input type="text" name="aim" size="15" value="" /><br />
ICQ: <input type="text" name="icq" size="15" value="" /><br />
MSN: <input type="text" name="msn" size="15" value="" /><br />
YIM: <input type="text" name="yahoo" size="15" value="" />
</td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Birthdate:</span></td>
 <td class="optionscolumn">
<select name="birthmonth"><option value=""></option><option value="1">January</option><option value="2">February</option><option value="3">March</option><option value="4">April</option><option value="5">May</option><option value="6">June</option><option value="7">July</option><option value="8">August</option><option value="9">September</option><option value="10">October</option><option value="11">November</option><option value="12">December</option></select>
<select name="birthday"><option value=""></option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option><option value="6">6</option><option value="7">7</option><option value="8">8</option><option value="9">9</option><option value="10">10</option><option value="11">11</option><option value="12">12</option><option value="13">13</option><option value="14">14</option><option value="15">15</option><option value="16">16</option><option value="17">17</option><option value="18">18</option><option value="19">19</option><option value="20">20</option><option value="21">21</option><option value="22">22</option><option value="23">23</option><option value="24">24</option><option value="25">25</option><option value="26">26</option><option value="27">27</option><option value="28">28</option><option value="29">29</option><option value="30">30</option><option value="31">31</option></select>
<select name="birthyear"><option value=""></option><option value="1900">1900</option><option value="1901">1901</option><option value="1902">1902</option><option value="1903">1903</option><option value="1904">1904</option><option value="1905">1905</option><option value="1906">1906</option><option value="1907">1907</option><option value="1908">1908</option><option value="1909">1909</option><option value="1910">1910</option><option value="1911">1911</option><option value="1912">1912</option><option value="1913">1913</option><option value="1914">1914</option><option value="1915">1915</option><option value="1916">1916</option><option value="1917">1917</option><option value="1918">1918</option><option value="1919">1919</option><option value="1920">1920</option><option value="1921">1921</option><option value="1922">1922</option><option value="1923">1923</option><option value="1924">1924</option><option value="1925">1925</option><option value="1926">1926</option><option value="1927">1927</option><option value="1928">1928</option><option value="1929">1929</option><option value="1930">1930</option><option value="1931">1931</option><option value="1932">1932</option><option value="1933">1933</option><option value="1934">1934</option><option value="1935">1935</option><option value="1936">1936</option><option value="1937">1937</option><option value="1938">1938</option><option value="1939">1939</option><option value="1940">1940</option><option value="1941">1941</option><option value="1942">1942</option><option value="1943">1943</option><option value="1944">1944</option><option value="1945">1945</option><option value="1946">1946</option><option value="1947">1947</option><option value="1948">1948</option><option value="1949">1949</option><option value="1950">1950</option><option value="1951">1951</option><option value="1952">1952</option><option value="1953">1953</option><option value="1954">1954</option><option value="1955">1955</option><option value="1956">1956</option><option value="1957">1957</option><option value="1958">1958</option><option value="1959">1959</option><option value="1960">1960</option><option value="1961">1961</option><option value="1962">1962</option><option value="1963">1963</option><option value="1964">1964</option><option value="1965">1965</option><option value="1966">1966</option><option value="1967">1967</option><option value="1968">1968</option><option value="1969">1969</option><option value="1970">1970</option><option value="1971">1971</option><option value="1972">1972</option><option value="1973">1973</option><option value="1974">1974</option><option value="1975">1975</option><option value="1976">1976</option><option value="1977">1977</option><option value="1978">1978</option><option value="1979">1979</option><option value="1980">1980</option><option value="1981">1981</option><option value="1982">1982</option><option value="1983">1983</option><option value="1984">1984</option><option value="1985">1985</option><option value="1986">1986</option><option value="1987">1987</option><option value="1988">1988</option><option value="1989">1989</option><option value="1990">1990</option><option value="1991">1991</option><option value="1992">1992</option><option value="1993">1993</option><option value="1994">1994</option><option value="1995">1995</option><option value="1996">1996</option><option value="1997">1997</option><option value="1998">1998</option><option value="1999">1999</option><option value="2000">2000</option><option value="2001">2001</option><option value="2002">2002</option><option value="2003">2003</option><option value="2004">2004</option></select>
</td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Show my online status to:</span></td>
 <td class="optionscolumn">
  <select name="visibility">
  <option value="everyone" selected="selected">everyone</option><option value="buddies">buddies only</option><option value="nobody">no one</option>
  </select>
 </td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Post Editor:</span></td>
 <td class="optionscolumn"><select name="posteditor"><option value="plain" selected="selected">plain</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Show avatars by posts?</span></td>
 <td class="optionscolumn"><select name="showavatars"><option value="yes" selected="selected">yes</option><option value="no">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Show signatures below posts?</span></td>
 <td class="optionscolumn"><select name="showsigs"><option value="yes" selected="selected">yes</option><option value="no">no</option></select></td>
</tr>
<tr>
 <td class="newsmall"><span class="labels">Referring Member:</span>
<br />If a current member of this site recommended that you come here, type their username.</td>
 <td class="optionscolumn"><input type="text" name="referrer" size="30" /></td>
</tr>


<!-- INSERT NEW FIELDS HERE --> 


<tr>
 <td class="newsmall"><span class="labels">Anti-Spam Image:</span>
<br />Type the letters and numbers shown on the left into the box on the right (this is to prevent automated submissions).</td>
 <td class="optionscolumn"><img src="http://www.hostectory.com/securityimage.php" alt="security image" class="bullet" /> <input type="text" name="securityimage" size="4" maxlength="4" /> </td>
</tr>
</table>
<input type="checkbox" name="tos" value="1" /> I have read and agree to the <a style="cursor: hand" onclick="window.open('index.php?custom=yes&amp;TID=tos&usewrapper=no', 'StatusBar', 'toolbar=no,resizable=no,scrollbars=yes,width=600,height=400');">terms of service</a><br /><input type="checkbox" name="coppa" value="1"> I certify that I am either 13 years of age or older, or have already returned the <a href="http://www.hostectory.com/coppa.php" target="_blank">parental permission form</a><br /><input type="hidden" name="customwrapper" value="{CUSTOMWRAPPER}" />
<input type="hidden" name="redirectto" value="{REDIRECTTO}" />
<br /><input type="submit" value="Submit" class="button" />
</form>
<br /></TD>
</TR>
</TABLE>

<div class="clear"></div>

<TABLE width=840 align=center cellpadding=5 cellspacing=0 border=0 bgcolor="#CCCCCC">
<TR>
	<TD width=70% align=left>

	<!-- Code for 'Search for in category specific' was here. But this is causing the issue of total links appearing twice at the top left corner, so it was removed. However, use this left space to display a text ad -->

	</TD>
	
	<TD width=30% align=right>

	<form action="http://www.hostectory.com/redirecttourl.php">
	<select name="catid">
	<option value="0">Choose Category</option>
	<option value="2"> Cheap Web Hosting Plans</option><option value="3"> Intermediate Hosting Plans</option><option value="4"> Advanced Web Hosting Plans</option><option value="5"> Reseller Web Hosting Plans</option><option value="6"> Dedicated Web Hosting Plans</option><option value="7"> Virtual Web Hosting Plans</option><option value="8"> Colocation Web Hosting Plans</option><option value="9"> Other Hosting Related Plans</option>
	</select>
	<input type="submit" value="Go" class="button" />
	</form>

	</TD>
</TR>
</TABLE>

<div class="clear"></div>

</div>
<P></P>
<TABLE width=840 cellpadding=1 cellspacing=1 border=0 align=center id=resources>
<TR align=center><TD align=center>
<div align=center id=navi>
<UL>
	<LI class=length><A HREF="http://www.hostorials.com" target=_blank class="newsmall"><font color="#000000">Premium hosting & domain articles</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>

	<LI class=length><A HREF="http://www.hostwhois.com" target=_blank class="newsmall"><font color="#000000">Search web hosting companies by location</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.whoissoft.com" target=_blank class="newsmall"><font color="#000000">Domain name and IP whois tools for all</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.hostology.info" target=_blank class="newsmall"><font color="#000000">Hosting & Domain help guides,articles & more</font></A></LI>

	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.namecradle.com" target=_blank class="newsmall"><font color="#000000">Affordable Domain names registration</font></A></LI>

	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.hostopedia.info" target=_blank class="newsmall"><font color="#000000">web hosting & domain KnowledgeBase</font></A></LI>

	<LI width=24 style="padding-top: 3px; padding-right: 14px;"><IMG SRC="http://www.hostectory.com/img/connections.gif" BORDER="0" ALT="connections"></LI>
	
</UL></div></TD>
</TR>
</TABLE>

<P></P>

<TABLE width=840 cellpadding=1 cellspacing=1 border=0 align=center>
<TR align=center><TD align=center>
<div align=center id=navi>
<UL>
	<LI width=24 style="padding-top: 3px; padding-left: 14px;"><IMG SRC="http://www.hostectory.com/img/connections_r.gif" BORDER="0" ALT="connections"></LI>
	<LI class=length><A HREF="http://www.hostoogle.com" target=_blank class="newsmall"><font color="#000000">Webmaster search engine & tool bar for IE</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" BORDER="0" ALT="">

	<LI class=length><A HREF="http://www.hostpolls.com" target=_blank class="newsmall"><font color="#000000">web hosting Surveys, Polls & Research</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.hostbubble.com" target=_blank class="newsmall"><font color="#000000">Web hosting & Domains names Marketplace</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.dropoogle.com" target=_blank class="newsmall"><font color="#000000">Dropped (ing) domain names search engine</font></A></LI>

	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.hostoholic.com" target=_blank class="newsmall"><font color="#000000">Find web hosting & domain sellers by type</font></A></LI>

	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.hostletter.com" target=_blank class="newsmall"><font color="#000000">Hosting & domain industry newsletter</font></A></LI>

	
</UL></div></TD>
</TR>
</TABLE>
<P></P>

<TABLE width=840 cellpadding=1 cellspacing=1 border=0 align=center>
<TR>
	<TD align=left valign=top width=800>
	
	<div class=desc>
	<font size=1 face=verdana>
	
	<A HREF="http://www.hostectory.com/" class=newsmall target=_blank>Web hosting Plans</A>&nbsp;<font face="Lucida Sans Unicode" size=1>|</font>&nbsp;
	
		
	</font></div>
	</TD>
	<TD align=right width=25><A href="http://www.hostectory.com/resources.php"><IMG SRC="http://www.hostectory.com/img/reources_blue.png" BORDER="0" ALT=""></A></TD>
</TR>
</TABLE>

<P></P>

<TABLE width=840 cellpadding=1 cellspacing=1 border=0 align=center id=resources>
<TR align=center><TD align=center>
<div align=center id=navi>
<UL>
	
	<LI class=length><A HREF="http://www.hostvertise.com" target=_blank class="newsmall"><font color="#000000">web hosting & domain Pixel showcase</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.humannodes.com/" target=_blank class="newsmall"><font color="#000000">Directory of Online Communities</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.windows9x.com/" target=_blank class="newsmall"><font color="#000000">Resources for windows 9x family of OS's</font></A></LI>
	
	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.deepcrawl.com/" target=_blank class="newsmall"><font color="#000000">Directory of search engine resources</font></A></LI>

	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://www.scriptoholic.com/" target=_blank class="newsmall"><font color="#000000">Complete webmaster scripting resources</font></A></LI>

	<LI style="padding-top: 4px;"><IMG SRC="http://www.hostectory.com/img/scroll_spacer.gif" WIDTH="3" HEIGHT="25" BORDER="0" ALT=""></LI>
	
	<LI class=length><A HREF="http://resources.adbubble.com/" target=_blank class="newsmall"><font color="#000000">Dir of advertising resources & help</font></A></LI>

	<LI width=24 style="padding-top: 3px; padding-right: 14px;"><IMG SRC="http://www.hostectory.com/img/connections.gif" BORDER="0" ALT="connections"></LI>
	
</UL></div></TD>
</TR>
</TABLE>





<P></P>

<TABLE width=840 cellpadding=0 cellspacing=0 align=center border=0>
<TR>
	<TD align=left class="newsmall">
	
	CopyRight&nbsp;&copy;&nbsp;2006 - 08,&nbsp;<a  href="http://www.hostectory.com/" class="newsmall" target="_blank">Hostectory</a>. All Rights Reserved <font size=1 "Lucida Sans Unicode">|</font> <A href="http://www.hostectory.com/topplans.php">Top Plans</A> <font size=1 "Lucida Sans Unicode">| </font><A href="http://www.hostectory.com/tags.php">Tag Cloud</A> <font size=1 "Lucida Sans Unicode">| </font><A href="http://www.hostectory.com/advertise.php">Advertise</A> 
	<BR>
	<div class=newsmall>
	<A href="http://www.hostectory.com/policies.php">Policies</A> <font size=1 "Lucida Sans Unicode">| </font>
	<A href="http://www.hostectory.com/about.php">About</A> <font size=1 "Lucida Sans Unicode">| </font>
	<a href="http://www.hostectory.com/contactform.php">Contact</a> <font face="Lucida Sans Unicode" size=1>|</font>  <a href="http://www.hostectory.com/members/">Members</a> <font face="Lucida Sans Unicode" size=1>|</font> <a href="http://www.hostectory.com/calendar.php">Calendar</a> <font face="Lucida Sans Unicode" size=1>|</font> <a href="http://www.hostectory.com/newposts.php">New Plans</a> <font face="Lucida Sans Unicode" size=1>|</font> <a href="http://www.hostectory.com/help/">Help</a> <font face="Lucida Sans Unicode" size=1>|</font> <a href="http://www.hostectory.com/online.php">Users Online</a>
	</div>
	</TD>
	<TD align=right>
	<font size=1 face=verdana>
	<B>Proudly Hosted By: <A HREF="http://www.remcom.net/" target="_blank"><font color="#FF6600"><B>Remcom</B></font></A></B>
	</font>
	</TD>
</TR>

<TR><TD height=2 colspan=2></TD></TR>

<TR>
	<TD colspan=2>











	</font>
	</TD>
</TR>
</TABLE>


</body>
</html>