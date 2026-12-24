
<html>
<head>
<title>管理员登录</title>
<meta http-equiv="Content-Type" content="text/html; charset=gb2312">
<link rel="stylesheet" href="images/style.css">
<script language=javascript>
<!--
function SetFocus()
{
if (document.Login.Adminname.value=="")
	document.Login.Adminname.focus();
else
	document.Login.Adminname.select();
}
function CheckForm()
{
	if(document.Login.Adminname.value=="")
	{
		alert("请输入用户名！");
		document.Login.Adminname.focus();
		return false;
	}
	if(document.Login.Password.value == "")
	{
		alert("请输入密码！");
		document.Login.Password.focus();
		return false;
	}
	if (document.Login.CheckCode.value==""){
       alert ("请输入您的验证码！");
       document.Login.CheckCode.focus();
       return(false);
    }
}

function CheckBrowser() 
{
  var app=navigator.appName;
  var verStr=navigator.appVersion;
  if (app.indexOf('Netscape') != -1) {
    alert("网站提示：nn    您使用的是Netscape浏览器，可能会导致无法使用后台的部分功能。建议您使用 IE6.0 或以上版本。");
  } 
//  else if (app.indexOf('Microsoft') != -1) {
//    if (verStr.indexOf("MSIE 3.0")!=-1 || verStr.indexOf("MSIE 4.0") != -1 || verStr.indexOf("MSIE 5.0") != -1 || verStr.indexOf("MSIE 5.1") != -1)
//      alert("网站提示：nn    您的浏览器版本太低，可能会导致无法使用后台的部分功能。建议您使用 IE6.0 或以上版本。");
//  }
}
//-->
</script>
<style type="text/css">
<!--
.STYLE1 {
	color: #FFFFFF;
	font-weight: bold;
}
-->
</style>
</head>
<body oncontextmenu=self.event.returnValue=false onselectstart="return false" leftmargin="0" topmargin="20" marginwidth="0" marginheight="0" bgcolor="#F2F2F2">
<script language="">
var travel=true
var hotkey=98
var destination="http://www.joleo.net/" 
if (document.layers)
document.captureEvents(Event.KEYPRESS)
function gogo(e){
if (document.layers){
if (e.which==hotkey&&travel)
window.location=destination
}
else if (document.all){
if (event.keyCode==hotkey)
window.location=destination
}
}
document.onkeypress=gogo
</script>

<br>
<br>
<br>
<br>
<br>
<br>
<table width="567" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr>
    <td align="center"><img src="images/top.jpg" width="567" height="100"></td>
  </tr>
</table>
<table width="567" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr>
    <td width="40" align="center" background="images/left.jpg">&nbsp;</td>
    <td width="487" align="center" valign="top" background="images/back.jpg">
      <table width="100%" border="0" align="center" cellpadding="0" cellspacing="2">
	  <form name="Login" action="ad_ChkLogin.asp" method="post" target="_parent" onSubmit="return CheckForm();">
        <tr>
          <td width="0" height="30" align="right" class="txt"><span class="STYLE1">用户名：</span></td>
          <td width="0" height="30" class="txt"><input name="Adminname" type="text" class="Form"></td>
          <td width="0" height="30" class="txt"><span class="STYLE1">密　码：</span></td>
          <td width="0" height="30" class="txt"><input name="Password"  type="password" class="Form"></td>
          <td width="0" height="30" class="txt"><span class="STYLE1">验证码：</span></td>
          <td width="0" height="30" class="txt"><input name="CheckCode" size="6" maxlength="4" class="Form2"></td>
          <td width="0" class="txt"><img src="inc/checkcode.asp"></td>
        </tr>
        <tr>
          <td height="30" colspan="7" class="txt"><div align="center"><span class="LoginFont">
              <input type="image" name="imageField" src="images/submit.jpg">
              </span>&nbsp;<br>
          </div></td>
        </tr>
		</form>
      </table>
    </td>
    <td width="40" align="center" background="images/right.jpg">&nbsp;</td>
  </tr>
</table>
<table width="567" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr>
    <td width="65" align="center"><img src="images/left2.jpg" width="65" height="30"></td>
    <td width="4" align="left" bgcolor="#FFFFFF"></td>
    <td width="427" align="left" bgcolor="#FFFFFF" class="info"><marquee truespeed="20" class="txt">
      网站后台管理系统V2007(Beta)测试中!
    </marquee></td>
    <td width="65" align="center"><img src="images/right2.jpg" width="65" height="30"></td>
  </tr>
</table>
<table width="567" border="0" align="center" cellpadding="0" cellspacing="0">
  <tr>
    <td align="center"><img src="images/end.jpg" width="567" height="34"></td>
  </tr>
</table>
  <table width="100%"  border="0" cellpadding="0" cellspacing="0">
    <tr>
      <td>
<div align="center" class="txt"><br>
      注意:如果不能显示验证码,<a href="reg.rar">请点击这里下载WindowsXpSP2验证码补丁</a></div>        </td>
    </tr>
</table>
<script language="JavaScript" type="text/JavaScript">
CheckBrowser();
SetFocus(); 
</script>
<script language="JavaScript" src="images/softkeyboard.js"></script>
</body>
</html>
