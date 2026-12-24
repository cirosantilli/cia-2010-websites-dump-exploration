<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<title>Contact Us</title>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<link rel='stylesheet' href='styles/styles.css' media='all'/>
<style>
label
{
	font-family : Arial, Helvetica, sans-serif;
	font-size : 14px;
	margin-right:15px;

}
.err
{
	font-family : Verdana, Helvetica, sans-serif;
	font-size : 12px;
	color: red;
}
form{
background:none repeat scroll 0 0 #FFFFFF;
border-bottom-color:#6699CC;
border-top-color:#6699CC;
}
a:hover{
color: #FE9900;
}
</style>
<!-- a helper script for vaidating the form-->
<script language="JavaScript" src="scripts/gen_validatorv31.js" type="text/javascript"></script>
</head>
<body>
<div id="maincontainer1">
  <div id="header">
    <ul>

<li>
      <a href="index.php">Home</a></li>
	
    <li>
      <a href="aboutus.php">Service Department</a></li>

	 <li>      <a href="Inventory.php">Inventory</a></li>
	 
	 <li>     <a href="form.php">Credit Application</a></li>
	
	
<!--	<li>
      <a href='search.php?'>Advanced Search</a></li>
	   
	   -->
	   <li class="currentpage">
      <a href="contactus.php">Contact Us</a></li>
</ul>
  </div>
  <div id="container">
  <div style="margin: 0px auto; padding-bottom: 20px; width: 860px; text-indent: 5px;" class="infobar">

	<a href="Inventory.php?">Back to Inventory</a>


	<div class="right">
	</div>

</div>
   

<table border=0  style="width: 800px;" ><tr><td style="padding-left:80px;" width="450px">
<div id='contact_form_errorloc' class='err'></div>
<form method="POST" name="contact_form"
action="/contactus.php">
<div style=" width:500px; margin-left:auto; margin-right:auto; padding-top: 10px;padding-bottom:50px;">
<p>
<label for='name'>Name: </label>
<input style="width:250px;" type="text" name="name" value=''>
</p>
<p>
<label for='email'>Email: </label>
<input style="width:250px;" type="text" name="email" value=''>
</p>
<p style="margin-top: 10px;">
<label  for='message'>Message:</label> <br>
<textarea name="message" rows=8 cols=38></textarea>
</p>
<p>
<img src="captcha_code_file.php?rand=181007876" id='captchaimg' ><br>
<label for='message'>Enter the code above here :</label><br>
<input style="width:250px;" id="6_letters_code" name="6_letters_code" type="text"><br>
<small style="font-size:10px;">Can't read the image? click <a href='javascript: refreshCaptcha();'>here</a> to refresh</small>
</p>
<input style="padding:3px;width:100px;"type="submit" value="Submit" name='submit'>
</div>
</form>

</td><td valign="top">


<table>
<tr><td valign="top"><b>Address</b>:</td><td> 1005 N. Scottsdale Rd.<br>
				 Scottsdale AZ 85257 </td></tr>
<tr><td><b>Phone</b>:</td><td>480-827-7675 </td></tr>
<tr><td><b>Fax</b>:</td><td>480-827-7669 </td></tr>
<tr><td><b>Email</b>:</td><td>Sales@autostylesaz.com</td></tr>
</table>

<br><br>
<table><tr><td><img src="images/address.jpg" height="300px" width="300px"></td></tr></table>



</td></tr></table>


<script language="JavaScript">
// Code for validating the form
// Visit http://www.javascript-coder.com/html-form/javascript-form-validation.phtml
// for details
var frmvalidator  = new Validator("contact_form");
//remove the following two lines if you like error message box popups
frmvalidator.EnableOnPageErrorDisplaySingleBox();
frmvalidator.EnableMsgsTogether();

frmvalidator.addValidation("name","req","Please provide your name");
frmvalidator.addValidation("email","req","Please provide your email");
frmvalidator.addValidation("email","email","Please enter a valid email address");
</script>
<script language='JavaScript' type='text/javascript'>
function refreshCaptcha()
{
	var img = document.images['captchaimg'];
	img.src = img.src.substring(0,img.src.lastIndexOf("?"))+"?rand="+Math.random()*1000;
}
</script>

<div style="margin: 0px auto; padding-bottom: 20px; width: 860px; text-indent: 5px;" class="infobar">

	<a href="Inventory.php?">Back to Inventory</a>

	<div class="right">
	</div>

</div>
  </div>
  <div class="clear">&nbsp;</div>
  <div id="footer">
    <div id="footermenu1">
    

<table width="700px" align="center">
<tr><td align="right"><p><a href="index.php">Home</a></p>
		<p><a href="aboutus.php">Service Department</a></p>
		<p><a href="Inventory.php">Inventory</a></p>
		<p><a href="form.php">Credit Application</a></p>
		<!--<p><a href="search.php">Advanced Search</a></p>-->
		<p><a href="contactus.php">Contact Us</a></p></td>
		<td><img src="images/xfooterlogo.png"/><br />
		<p align="center">Designed by<a href="http://zeustek.com" title="affordable seo company">zeustek</a></p>
		</td></tr></table>
	
	
	
	


</div>

  </div>
</div>
</body>
</html>
