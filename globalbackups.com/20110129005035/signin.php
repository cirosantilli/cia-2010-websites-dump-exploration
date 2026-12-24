<HTML>
<HEAD>
<TITLE>Customer Login - Global Backups Inc.</TITLE>
<link rel="stylesheet" type="text/css" href="signin.css" />
</HEAD>

<body BGCOLOR=#FFFFFF LEFTMARGIN=0 TOPMARGIN=0 MARGINWIDTH=0 MARGINHEIGHT=0>

<table WIDTH=800 BORDER=0 CELLPADDING=0 CELLSPACING=0>
<TR>
        <TD>
            <IMG SRC="images/login_01.jpg" WIDTH=400 HEIGHT=125 ALT=""></TD>
        <TD>            <object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="400" height="125">
          <param name="movie" value="login_nav.swf">
          <param name="quality" value="high">
          <embed src="login_nav.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="400" height="125"></embed>
        </object></TD>
    </TR>
</table>

<form name="form1" method="post" action="dologin.php">

<TABLE WIDTH="800" HEIGHT="500" background="images/login_03.jpg" BORDER=0 CELLPADDING=0 CELLSPACING=0>
<TR>
<td align="center" valign="top" height="200">
    <br>
    <br>
    <table class="logintbl">
          <tr><th class="logintbl" colspan="2">&nbsp;</th></tr>
          <tr><th class="logintbl" colspan="2"><u>Login</u></th></tr>
          <tr>
            <td class="col1">Username:</td>
            <td class="col2"><input name="in_username" type="text" size="30"></td>
          </tr>
          <tr>
            <td class="col1">Password:</td>
            <td class="col2"><input type="password" name="in_password" size="30"></td>
          </tr>
          <tr><th class="logintbl" colspan="2">&nbsp;</th></tr>
          <tr><th class="logintbl" colspan="2"><input name="submit_form" type="submit" value="Sign-in"></th></tr>
          <tr><th class="logintbl" colspan="2">&nbsp;</th></tr>
    </table>
</td>
</tr>

<tr>
<td align="center" valign="top"><br><font color="#FF0000"></font></td>
</tr>

</table>
</form>

</body>
</html>

