<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
    "http://www.w3.org/TR/html4/loose.dtd">

<html>
<head>
<meta http-equiv="Content-Type" content="text/html">
<meta http-equiv="Cache-Control" content="no-cache">
<title>My Agent Desk - Registration</title>

<link rel="stylesheet" href="/style/dhtmlwindow.css" TYPE="text/css" MEDIA="screen">
<link rel="stylesheet" href="/style/default.css" TYPE="text/css" MEDIA="screen">

<script language="JavaScript" type="text/javascript">
var context = "";
</script>

<script type="text/javascript" src="/scripts/dhtmlwindow.js"></script>
<script type="text/javascript" src="/scripts/AjaxRequest.js"></script>
<script type="text/javascript" src="/scripts/pwd_strength.js"></script>
<script type="text/javascript" src="/scripts/default.js"></script>
<script type="text/javascript" src="/scripts/validate.js"></script>
<script type="text/javascript" src="/scripts/help.js"></script>
<script type="text/javascript" src="/scripts/auth.js"></script>


<script type="text/javascript" src="http://partner.googleadservices.com/gampad/g
oogle_service.js">
</script>
<script type="text/javascript">
  GS_googleAddAdSenseService("ca-pub-5818218035454399");
  GS_googleEnableAllServices();
</script>
<script type="text/javascript">
  GA_googleAddSlot("ca-pub-5818218035454399", "Register_LF_1");
  GA_googleAddSlot("ca-pub-5818218035454399", "Register_LF_2");
  GA_googleAddSlot("ca-pub-5818218035454399", "Register_LF_3");
  GA_googleAddSlot("ca-pub-5818218035454399", "Register_rt_1");
  GA_googleAddSlot("ca-pub-5818218035454399", "Register_rt_2");
  GA_googleAddSlot("ca-pub-5818218035454399", "Register_rt_3");
</script>
<script type="text/javascript">
  GA_googleFetchAds();
</script>

</head>

<body>
<table width='100%'>
<tr valign='top'>
<td class='leftMargin'>
<div class='adspot'>
<script type="text/javascript">
  GA_googleFillSlot("Register_LF_1");
</script>
</div>
<div class='adspot'>
<script type="text/javascript">
  GA_googleFillSlot("Register_LF_2");
</script>
</div>
<div class='adspot'>
<script type="text/javascript">
  GA_googleFillSlot("Register_LF_3");
</script>
</div>
</td>
<td align='center'>
<h2 align=center>My Agent Desk - User Registration</h2>
<form method=post id=regForm action="servlet/register">
<table align=center border=0>
<tbody>
<tr><td align=right class=label>Email:</td><td align=left><input type=text onChange="loginInput(this,'emailError')" id="email" name="email" value="" size=30><br><span id="emailError" name="emailError" class=error></span></td></tr>
<tr><td align=right class=label>First Name:</td><td align=left><input type=text name="fname" value="" size=20></td></tr>
<tr><td align=right class=label>Last Name:</td><td align=left><input type=text id="lname" name="lname" value="" size=20></td></tr>
<tr><td align=right class=label>Password:</td><td align=left><table><tr><td align=left><input type=password id="password" name="password" onKeyup="runPassword(this.value,'password');" value="" size=15></td><td align=left><img onClick="showHelp('password')" src='images/help.gif' class='helpImg'></td><td align=left><div><div id="password_text" style="font-size:0.6em; width: 80px"></div><div id="password_bar" style="font-size: 1px; height: 2px; width: 0px; border: 1px solid white;"></div></div></td></tr></table></td></tr>
<tr><td align=right class=label>Re-Enter Password:</td><td align=left><input onBlur="pwdInput()" type=password id="password2" name="password2" value="" size=15><br><span id="pwdError" name="pwdError" class="error"></span></td></tr>
<tr><td align=right class=label>User Type:</td><td align=left><select id=userType onChange="userTypeInput();" name="userType"><option value="none">-- Select One --</option> <option value="agent">Agent</option> <option value="broker">Managing Broker</option> <option value="owner">Franchise Owner</option> </select><br><input type=text name="otherUserType" id="otherUserType" size=20 style="display:none"></td></tr>
<tr><td align=right class=label><span id='officeZipLabel' style='display:none'>Office Zip:</span></td><td align=left><span id=officeZipData style='display:none'><table><tr><td><input type=text id="zip" name="zip" onKeyup="officeZipInput(this.value)" value="" size=5></td><td><img onClick="showHelp('officeZip')" src='images/help.gif' class='helpImg'></td></tr></table><span id="zipError" name=zipError class="error"></span></span></td></tr> 
<tr><td align=right class=label><span id=cityLabel style="display:none">City:</span></td><td align=left><span id=cityData style="display:none"><input type=text id="city" name="city" value="" size=20 disabled> <span class=label>State:</span> <input type=text id="state" name="state" value="" size=2 disabled></span></td></tr> 
<tr><td align=right class=label><span id=companyLabel style="display:none">Company/Franchise Name:</span></td><td align=left><span id=companyData style="display:none"><table><tr><td><select id=company onChange="companyInput(this);" name="company" disabled><option value=-1>-- Select Company --</option></select></td><td><img onClick="showHelp('companyName')" src=images/help.gif class=helpDiv></td></tr></table><input onKeyup="companyNameInput()" type=text id="companyName" name="companyName" size=30 style="display:none;"></span></td></tr>
<tr><td align=right class=label><span id=brokerNameLabel style="display:none">Brokerage Name:</span></td><td align=left><span id=brokerNameData style="display:none"><table><tr><td><input type=text id="brokerage" name="brokerage" size=30 disabled></td><td><img onClick="showHelp('brokerName')" src='images/help.gif' class='helpImg'></td></tr></table></span></td></tr>
<tr><td align=right class=label><span id=brokerCodeLabel style="display:none">Broker Code:</span></td><td><span id=brokerCodeData style="display:none"><table><tr><td><input type=text onChange="brokerInput(this.value)" id="brokerCode" name="brokerCode" size=20 disabled></td><td><img onClick="showHelp('brokerCode')" src='images/help.gif' class='helpImg'></td></tr></table><span class=error id=brokerError name=brokerError></span><span id=brokerName name=brokerName></span></span></td></tr>
<tr valign=middle><td align=right colspan=2 class=data><span id=proSpan style='display:none'><input type=checkbox name=pro id=pro> I certify that I am a licensed Real Estate professional</span></td></tr>
<tr valign=middle><td align=right class=data colspan=2><input type=checkbox name=tos id=tos> I have read and I agree to the <a target=_ href=tos.html>Terms of Service</a></td></tr>
<tr><td align=right class=label>Promo code:</td><td align=left><table><tr><td algin=left><input id=promoCode type=text name=promoCode size=10></td><td><img onClick="showHelp('promoCode')" src='images/help.gif' class='helpImg'></td></tr></table></td></tr>
<tr><td align=right class=label>Enter the security code<br>displayed to the right </td><td align=left><table><tr><td><input id=security type=text name=security size=4></td><td><img src=servlet/image?type=security></td><td><img onClick="showHelp('securityCode')" src='images/help.gif' class='helpImg'></td></tr></table></td></tr>
<tr><td align=right colspan=2>&nbsp;</td></tr>
<tr><td colspan=2 align=center><input onClick="return register();" type=submit value="Submit"></td></tr>
</tbody>
</table>
<input type=hidden name=action value=register>
<input type=hidden name=invite value='null'>
</form>
</td>
<td class='rightMargin'>
<div class='adspot'>
<script type="text/javascript">
  GA_googleFillSlot("Register_rt_1");
</script>
</div>
<div class='adspot'>
<script type="text/javascript">
  GA_googleFillSlot("Register_rt_2");
</script>
</div>
<div class='adspot'>
<script type="text/javascript">
  GA_googleFillSlot("Register_rt_3");
</script>
</div>
</td>
</tr>
</table>
<br clear=all>
<hr noshade size=1 style='margin-bottom:0px;color:#85bad9;'>
<div class='footer' style='float:right;margin-top:2px;margin-right:10px;'>&copy; Copyright 2008-2009 One Juncture Inc, all rights reserved.</div>
<div class='footer' style='margin-left:10px; margin-top:2px;'>
<a href="http://www.myagentdesk.com/datafeed/">Data Feeds</a> - 
<a href="http://www.myagentdesk.com/tos.html">Terms of Service</a> - 
<a href="http://www.myagentdesk.com/privacy.html">Privacy Policy</a> - 
<a href="http://www.myagentdesk.com/contacts.html">Contact Us</a> 
</div>

<script type="text/javascript">
var gaJsHost = (("https:" == document.location.protocol) ? "https://ssl." : "http://www.");
document.write(unescape("%3Cscript src='" + gaJsHost + "google-analytics.com/ga.js' type='text/javascript'%3E%3C/script%3E"));
</script>

<script type="text/javascript">
var pageTracker = _gat._getTracker("UA-5566122-1");
pageTracker._trackPageview();
</script>

</body>
</html>
