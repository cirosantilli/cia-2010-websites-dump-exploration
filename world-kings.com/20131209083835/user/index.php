<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
<HTML>
<HEAD>
<title>Confixx Professional</title>
<META content="text/html; charset=iso-8859-1" http-equiv=Content-Type>
<LINK href="/skins/skin_1/style.css" rel=stylesheet type=text/css>
</HEAD>

<BODY bgColor=#ffffff bottomMargin=0 leftMargin=0 topMargin=0 MARGINHEIGHT="0" MARGINWIDTH="0" onload="document.loginform.username.focus()">
<form name="topredirect" action="index.php" target="_top" method="GET"></form>
<script>
if(window != parent)
{
	document.topredirect.submit();
}
</script>
<br>
<TABLE border=0 cellPadding=0 cellSpacing=0 align="center" width="400">
<TR> 
	<TD valign="top" align="center"><img src="/loginscreen.gif" width="396" height="85"></TD>
</TR>
<TR><TD><fieldset><legend>Please login</legend>
<TABLE border=0 cellPadding=2 cellSpacing=2 align="center" width="100%">
<FORM name="loginform" action="/login.php" method="POST" target="_top">
<TR>
<TD colspan="2">Enter the login name into "Login" and password into the "Password" fields respectively. Then click "Log in".</TD>
</TR>
<TR>
	<TD width="20%" align="right">Login:</TD>
	<TD width="80%"><INPUT type="text" name="username" style="width: 50%"></TD>
</TR>
<TR>
	<TD width="20%" align="right">Password:</TD>
	<TD width="80%"><INPUT type="password" name="password" style="width: 50%" maxlength="12"></TD>
</TR>
<TR>
	<TD colspan="2" align="right"><table cellpadding="0" cellspacing="0" border="0">
<tr>
<td><input type=image border=0 src="/skins/skin_1/pics/buttons/bt_img_left.gif" onclick="javascript:document.forms['loginform'].submit(); return false"></td>
<td background="/skins/skin_1/pics/buttons/bt_img_middle.jpg"><a href="javascript:document.forms['loginform'].submit()" class="button-1">Log in</a></td>
<td><input type=image border=0 src="/skins/skin_1/pics/buttons/bt_changepass.gif" onclick="javascript:document.forms['loginform'].submit(); return false"></td>
</tr>
</table></TD>
</TR>
</FORM>
</TABLE></fieldset>
</TD></TR>
<TR>
	<TD><fieldset><LEGEND>Forgot your password?</LEGEND><TABLE border=0 cellPadding=2 cellSpacing=2 align="center" width="100%">
	<tr>
	<td>If you forgot your password we will try to help you by sending it out to your email.</td>
	</tr>
	<tr>
	<td align="right"><table cellpadding="0" cellspacing="0" border="0">
<tr>
<td><input type=image border=0 src="/skins/skin_1/pics/buttons/bt_img_left.gif" onclick="javascript:location.href='/lostpwd.php'; return false"></td>
<td background="/skins/skin_1/pics/buttons/bt_img_middle.jpg"><a href="javascript:location.href='/lostpwd.php'" class="button-1">Get password</a></td>
<td><input type=image border=0 src="/skins/skin_1/pics/buttons/bt_changepass.gif" onclick="javascript:location.href='/lostpwd.php'; return false"></td>
</tr>
</table></td>
	</tr>
	</TABLE></fieldset></TD>
</TR>
<TR>
</TR>
</TABLE>
</BODY>
</HTML>
