<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>i.t.s. mail >></title>

<style type="text/css" media="screen">
	@import url("./itsmail.css");
</style>
<style type="text/css" media="print">
	@import url("./itsmail.css");
</style>


<SCRIPT src="itsmail.js">
</script>

<SCRIPT LANGUAGE="JavaScript">

function openNewWindow(URLtoOpen, windowName, windowFeatures) { 
newWindow=window.open(URLtoOpen, windowName, windowFeatures); 
}

</script>

</head>

<body background="bg.gif">

<table cellpadding="0" cellspacing="0" width="1024" height="768">
<tr>
<Td width="560px" bgcolor="#666666" valign="top">

<script language="JavaScript1.2" type="text/javascript">
<!--
function MM_findObj(n, d) { //v4.01
  var p,i,x;  if(!d) d=document; if((p=n.indexOf("?"))>0&&parent.frames.length) {
    d=parent.frames[n.substring(p+1)].document; n=n.substring(0,p);}
  if(!(x=d[n])&&d.all) x=d.all[n]; for (i=0;!x&&i<d.forms.length;i++) x=d.forms[i][n];
  for(i=0;!x&&d.layers&&i<d.layers.length;i++) x=MM_findObj(n,d.layers[i].document);
  if(!x && d.getElementById) x=d.getElementById(n); return x;
}
function MM_swapImage() { //v3.0
  var i,j=0,x,a=MM_swapImage.arguments; document.MM_sr=new Array; for(i=0;i<(a.length-2);i+=3)
   if ((x=MM_findObj(a[i]))!=null){document.MM_sr[j++]=x; if(!x.oSrc) x.oSrc=x.src; x.src=a[i+2];}
}
function MM_swapImgRestore() { //v3.0
  var i,x,a=document.MM_sr; for(i=0;a&&i<a.length&&(x=a[i])&&x.oSrc;i++) x.src=x.oSrc;
}

function MM_preloadImages() { //v3.0
  var d=document; if(d.images){ if(!d.MM_p) d.MM_p=new Array();
    var i,j=d.MM_p.length,a=MM_preloadImages.arguments; for(i=0; i<a.length; i++)
    if (a[i].indexOf("#")!=0){ d.MM_p[j]=new Image; d.MM_p[j++].src=a[i];}}
}

function openNewWindow(URLtoOpen, windowName, windowFeatures) { 
newWindow=window.open(URLtoOpen, windowName, windowFeatures); 
}

//-->
</script>

<body bgcolor="#ffffff" onLoad="MM_preloadImages('images/head_r2_c2_f2.gif');">
<table border="0" cellpadding="0" cellspacing="0" width="560">
  <tr>
   <td rowspan="5"><img name="head_r1_c1" src="images/head_r1_c1.gif" width="463" height="210" border="0" id="head_r1_c1" alt="" /></td>
   <td><img name="head_r1_c2" src="images/head_r1_c2.gif" width="97" height="18" border="0" id="head_r1_c2" alt="" /></td>
   </tr>
  <tr>
   <td><a href="javascript:openNewWindow('http://mail.google.com/a/itsmail.net','thewin','height=448,width=750,toolbar=yes,scrollbars=yes,resizable=yes')" onMouseOut="MM_swapImgRestore();" onMouseOver="MM_swapImage('head_r2_c2','','images/head_r2_c2_f2.gif',1);"><img name="head_r2_c2" src="images/head_r2_c2.gif" width="97" height="25" border="0" id="head_r2_c2" alt="" /></a></td>
   </tr>
  <tr>
   <td><a href="signUp.php" onmouseout="MM_swapImgRestore();" onmouseover="MM_swapImage('head_r3_c2','','images/head_r3_c2_f2.gif',1);"><img name="head_r3_c2" src="images/head_r3_c2.gif" width="97" height="31" border="0" id="head_r3_c2" alt="" /></a></td>
  </tr>
  <tr>
   <td><a href="index.php" onmouseout="MM_swapImgRestore();" onmouseover="MM_swapImage('head_r4_c2','','images/head_r4_c2_f2.gif',1);"><img name="head_r4_c2" src="images/head_r4_c2.gif" width="97" height="29" border="0" id="head_r4_c2" alt="" /></a></td>
   </tr>
  <tr>
   <td><img name="head_r5_c2" src="images/head_r5_c2.gif" width="97" height="107" border="0" id="head_r5_c2" alt="" /></td>
   </tr>
</table>
</body>


<img src="signUp.gif" style="margin-left:24px;" /><br />

<form style="margin-left:24px;" onSubmit="return validatePwd(); return validateEmail(); " name="signUp" action='form.php' method='POST'>
<font class="green">- << denotes a required field.<Br />
- Usernames must be at least 6 characters in length and no more than 20 with no spaces. <br />- Passwords need to be between 6 and 12 characters. Spaces are not allowed.
</font><br /><br /><br />
			 <input name="username" type="text" id="username" onfocus="if (this.value == 'preferred username') this.value = '';"  value="preferred username" size="32" maxlength="20" onKeyDown="javascript:check1(signUp.name);" /> @itsmail.net <font class="green"><<</font> 
             <br />
			 <input name="password" type="password" id="password" value="" size="32" maxlength="12"  /> password <font class="green"><< </font>
			 <br>
			 <input name="password2" type="password" id="password2" value="" size="32" maxlength="12"/> confirm password <font class="green"><<</font>
			 <br><br>  
			 <input name="firstname" type="text" id="firstname" onfocus="if (this.value == 'first name') this.value = '';"  value="first name" size="42" onKeyDown="javascript:check2(signUp.firstname);" /> <font class="green"><<</font>
			 <br>          
             <input name="lastname" type="text" id="lastname" onfocus="if (this.value == 'last name') this.value = '';"  value="last name" size="42" onKeyDown="javascript:check2(signUp.lastname);" /> <font class="green"><<</font>
			 <br>
			 <input name="email" type="text" id="email" onfocus="if (this.value == 'alternate email') this.value = '';"  value="alternate email" size="42" /> <font class="green"><< required to send account info</font>
			 <br><br>
			 <input name="address" type="text" id="address" onfocus="if (this.value == 'address') this.value = '';"  value="address" size="42" />
			 <br>
			  <input name="address2" type="text" id="address2" onfocus="if (this.value == 'address 2') this.value = '';"  value="address 2" size="42" />
			 <br>
			 <input name="state" type="text" id="state" onfocus="if (this.value == 'state') this.value = '';"  value="state" size="4"/> <font class="green"><<</font>  <input name="zip" type="text" id="zip" onfocus="if (this.value == 'zip') this.value = '';"  value="zip" size="8" /> <font class="green"><<</font>
			  <br><br><br>
			  Birthdate:
			 <input name="dob" type="text" id="dob" onfocus="javascript:vDateType='1'" onKeyUp="DateFormat(this,this.value,event,false,'1')" onBlur="DateFormat(this,this.value,event,true,'1')"  size="12" maxlength="8" /> mm/dd/yyyy <font class="green"><<</font>
			 <br><font class="green">i.t.s. illegal for us to create an account for anyone under 13 years of age!
             <br><br></font>
            Gender: <input class="checkbox" type="radio" name="gender" value="m" style="margin-left:8px;"/> M <input  class="checkbox"  type="radio" value="female" name="gender"/ > F
			<br><br> 
			<br>
			<input class="checkbox" type="checkbox" name="tos" />  <font class="green"><<</font> I accept the <a href="#" onClick="openNewWindow('tos.php','','width=548,height=500,scrollbars=yes')">terms of service</a>.<br><br><br><br>            
                        <input type="image" value="Submit" class="submit" src="submit.gif" alt="submit form" onclick="verify();">&nbsp;&nbsp;<input
 type="reset" value="Clear ++" class="submit" style="margin-bottom:6px;"> 
      </form>
<br><br><br><br><br>

</Td>
<td width="41px" background="edge.gif">

</td>
<Td bgcolor="#bdbdbd" width="423" valign="top">

	<table cellpadding="0" cellspacing="0">
	<tr>
	<td><img src="images.jpg" align="right" /></td>
	</tr>
	<tr>
	<td>
	
	<br /><Br /><br /><br /><br /><br />
<img src="generalInfo.gif" style="margin-left:24px;" alt="general information"><br />

<h2>2GB of storage space<br />
Integration with Google G-talk and most Google Services<br />
No e-mail account expiration<br />
Address book<br />
Vacation auto-responder<br />
Signature options<br />
POP Email</h2>
<font class="white">Import Contacts -</font><br />
<p>Move all your contacts from Yahoo! Mail, Outlook, <br />
and others to i.t.s m@il in just a few clicks.

</p>
<br /><br />
<img src="protection.gif" style="margin-left:24px;" alt="protection"><br />


<h2>Superior spam protection using innovative Google technology<br />
Image blocking<br />
Virus scanning<br />
</h2>	
	</td>
	</tr>
	</table>

</Td>
</tr>

<Tr>
<Td colspan="3" height="35" background="footerBg.gif">

</Td>
</Tr>
</table>

</body>
</html>
