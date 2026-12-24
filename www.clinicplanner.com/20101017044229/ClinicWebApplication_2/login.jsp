<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
"http://www.w3.org/TR/html4/loose.dtd">


<html xmlns:sf="sam'sNameSpace">
<head>
<META http-equiv="Content-Type" content="text/html; charset=UTF-8">
<link rel="stylesheet" type="text/css" href="css.css">
<title>Log in</title>
</head>
<body>
<div class="header_left">
<div class="header_right">
<b>
<center>
<h2> CLINIC PLANNING MODEL </h2>
</center>
</b>
</div>
</div>
<br>
<br>
<table class="subCoreMenu">
<tr>
<td><a href="model.jsp?nextPage=report&previousPage=login&sampleModel=true">Sample Model</a></td><td><a href="faq.jsp?nextPage=faq&previousPage=login">FAQ</a></td><td><a href="userGuide.jsp?previousPage=login">User's Guide</a></td><td><a href="contact.jsp?previousPage=login">Contacts</a></td><td><a href="login.jsp?message=logout">Login/Logout</a></td>
</tr>
</table>
</body>
</html><form method="POST">
<table>
<tr>
<td>
<table class="boxed">
<tr>
<th colspan="2">Log in</th>
</tr>
<tr>
<td>Username</td><td align="center"><input type="text" name="username"></td>
</tr>
<tr>
<td>Password</td><td><input type="password" name="password"></td>
</tr>
<tr>
<td colspan="2" align="center"><input type="submit" name="submit" value="Log in"></td>
</tr>
</table>
</td><td><a href="index.jsp?nextPage=register&previousPage=login"><input type="submit" name="submit" value="New User Registration"></a></td>
</tr>
</table>
<br>
<br>
<table border="0" width="30%">
<td><a href="login.jsp?message=forgottenPasswordSent"><input type="submit" name="submit" value="Recover Forgotten Password"></a></td>
<br>
<h5> Forgotten password?  Enter username or email address in the Username field above and click below.  Your username and password would be emailed to you. </h5>
</table>
<br>
<br>
<br>
<br>
<br>
<div class="copyright">
<h4>Copyright 2008 University of Maryland and <a href="http://www.montgomerycountymd.gov/hhstmpl.asp?url=/content/hhs/phs/APC/index.asp"> Montgomery County APC.</a> All rights reserved.</h4>
</div>
<div class="funding">
<h4>This project was supported by Cooperative Agreement Number U50/CCU302718 from the CDC to NACCHO. Its contents are solely the responsibility of the University of Maryland and the Advanced Practice Center for Public Health Emergency Preparedness and Response of Montgomery County, Maryland.</h4>
</div>
<input type="hidden" name="page" value="login">
</form>
