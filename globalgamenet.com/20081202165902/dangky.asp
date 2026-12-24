
<html><head>


<title>PC Games Shop</title>
<link rel="stylesheet" href="formatnn.css" type="text/css">

<style type="text/css">
@import url(format.css);
v\:* { behavior: url(#default#VML) }
html{
  scrollbar-face-color:#CFCED2;
  scrollbar-shadow-color:#CFCED2;
  scrollbar-highlight-color:#F6F6F7;
  scrollbar-3dlight-color:#B3B3B3;
  scrollbar-darkshadow-color:#919194;
  scrollbar-track-color:#e5e5e5;
  scrollbar-arrow-color:#000000;
}
.style1 {color: #CCCCCC}
.style2 {color: #cccccc}
</style>
<script language="javascript">
function checknull(){
	if(document.form2.Tenkhach.value==""||document.form2.Diachi.value==""||document.form2.Dienthoai.value==""||document.form2.Email.value==""||document.form2.Username.value==""||document.form2.Matkhau.value==""||document.form2.Golaimatkhau.value==""){
	alert("Ban chua nhap du du lieu");	
	}
}
function checkdienthoai(){
	var x=document.form2.Dienthoai.value;
	if(isNaN(x)){
		alert("Ban phai nhap so vao phan Dien Thoai");
	}

}
function CyJS_Utils_IsEmailValid(checkThisEmail)
{
var myEMailIsValid = true;
var myAtSymbolAt = checkThisEmail.indexOf('@');
var myLastDotAt = checkThisEmail.lastIndexOf('.');
var mySpaceAt = checkThisEmail.indexOf(' ');
var myLength = checkThisEmail.length;


// at least one @ must be present and not before position 2
// @yellow.com : NOT valid
// x@yellow.com : VALID

if (myAtSymbolAt < 1 )
 {myEMailIsValid = false}


// at least one . (dot) afer the @ is required
// x@yellow : NOT valid
// x.y@yellow : NOT valid
// x@yellow.org : VALID

if (myLastDotAt < myAtSymbolAt)
 {myEMailIsValid = false}

// at least two characters [com, uk, fr, ...] must occur after the last . (dot)
// x.y@yellow. : NOT valid
// x.y@yellow.a : NOT valid
// x.y@yellow.ca : VALID

if (myLength - myLastDotAt <= 2)
 {myEMailIsValid = false}


// no empty space " " is permitted (one may trim the email)
// x.y@yell ow.com : NOT valid

if (mySpaceAt != -1)
 {myEMailIsValid = false}


if (myEMailIsValid == false)

 {alert("email is NOT valid!")}


return myEMailIsValid
}
</script>
</head>

<body topmargin="0" leftmargin="0" alink="#aaaaaa" bgcolor="#cccccc" link="#aaaaaa" marginheight="0" marginwidth="0" vlink="#aaaaaa">

<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>
<td colspan="3" align="right">&nbsp;</td>

<td align="right">&nbsp;</td>
</tr>
</tbody></table>
<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>
<td colspan="2" rowspan="2" bgcolor="#333333"><img src="images/bigwebmaster-sign22.gif"></td>

<td height="101" align="center" bgcolor="#333333">&nbsp;</td>
<td rowspan="2" bgcolor="#333333" height="80" valign="bottom" width="31">
<img src="images/screw.gif" height="21" width="21">
<img src="images/angle-grey-white2.gif" height="39" width="31"></td>
</tr>
<tr>
<td height="9" valign="bottom">
<img src="images/horizontal-gradient2.gif" height="9" width="100%"></td>
</tr>
<tr>
<td width="150" height="100%" valign="top" bgcolor="#333333">
<div id="BlueCordPiece" style="position: absolute; top: 6px; left: 118px; width: 37px; height: 12px; z-index: 1;">
<img src="images/blue-cord-piece2.gif" height="9" width="37"></div>
<center>
<img src="images/redcord2.gif" height="25" width="150"><br>
<table width="140" border="1" align="center" cellpadding="2" cellspacing="2" bordercolor="#F0F0F0" class="menubgsearch">
  <tbody>
    <tr>
      <td class="menuHeader" bgcolor="#f0f0f0"> T&igrave;m Games </td>
    </tr>
    <tr>
      <td align="center" bgcolor="#444444"><form action="timkiem.asp"  method="post">
          <br>
          <input name="TenTim" id="TenTim" style="width: 90px; height: 25px;" size="10">
          <input value="Go" type="submit">
          <br>
          <br>
      </form></td>
    </tr>
  </tbody>
</table>
<br><br>
<table width="140" border="1" align="center" cellpadding="2" cellspacing="2" class="menubg9links">
  <tbody>
    <tr>
      <td class="menuHeader" bgcolor="#f0f0f0"> Danh s&aacute;ch Games</td>
    </tr>
    <tr>
      <td bgcolor="#444444"><br>
          <a href="default.asp">All Games</a><br>
          <a href="theloaigame.asp?MaLoai=AC">Action Games</a><br>
          <a href="theloaigame.asp?MaLoai=SG">Strategy Games</a><br>
          <a href="theloaigame.asp?MaLoai=RP">Role-Playing Games</a><br>
          <a href="theloaigame.asp?MaLoai=SP">Sport Games</a><br>
          <a href="theloaigame.asp?MaLoai=AG">Adventure Games</a><br>
          <a href="theloaigame.asp?MaLoai=SI">Simulation Games</a><br>
          <a href="theloaigame.asp?MaLoai=MM">MMORPG Games</a><br>
          <br>
      </td>
    </tr>
  </tbody>
</table>
<br><br>
<table width="140" border="1" align="center" cellpadding="2" cellspacing="2" class="menubg14links">
  <tbody>
    <tr>
      <td width="130" bgcolor="#f0f0f0" class="menuHeader"> Th&agrave;nh vi&ecirc;n</td>
    </tr>
    <tr>
      <td bgcolor="#444444"><p><a href="dangnhap.asp">&#272;&#259;ng nh&acirc;&#803;p</a><br>
              <a href="dangky.asp">&#272;&#259;ng k&yacute;</a><br>
              <a href="account.asp">Thay &#273;&#7893;i th&ocirc;ng tin</a> <br>
              <a href="giohang.asp">Gio&#777; ha&#768;ng</a><br>
              <a href="thoat.asp">Tho&aacute;t</a><br>
      </p></td>
    </tr>
  </tbody>
</table>
<br>

<br>




<table width="140" height="74" border="1" align="center" cellpadding="2" cellspacing="2" class="menubg26links">
  <tbody>
    <tr>
      <td height="16" bgcolor="#f0f0f0" class="menuHeader"> Li&ecirc;n h&#7879;</td>
    </tr>
    <tr>
      <td height="44" bgcolor="#444444"><a href="feedback.asp" target="_blank">G&#7917;i &yacute; ki&#7871;n</a><br>
          <a href="Admin/applet.asp">Th&#7889;ng k&ecirc;</a></td>
    </tr>
  </tbody>
</table>
<br>
</center>
</td>
<td background="images/vertical-gradient3.gif" bgcolor="#cccccc" height="100%" valign="top" width="39">
<img src="images/angle-grey-white-bothalf3.gif" height="29" width="39"></td>
<td bgcolor="#cccccc" valign="top">
<br><br>
<table align="center" border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>
<td class="notification">
<strong> </strong></td>
</tr>
</tbody></table>
<br><br>

        <table align="center" bgcolor="#555555" border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>
<td>

<table width="100%" height="965" border="0" align="center" cellpadding="6" cellspacing="1" bgcolor="#555555">
  <!--DWLayoutTable-->
<tbody><tr>
<td width="542" height="34" background="images/blue-gradient-bg.gif" bgcolor="#4e75cd" class="blockHeader">


<table border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>
<td align="left" class="blockHeader">&#272;&#259;ng k&yacute;</td>
</tr>
</tbody></table>

</td>
</tr>


<tr>
  <td valign="top"><TABLE width=621 border=1 align="center" cellPadding=1 cellSpacing=1 bgColor=#F0F0F0>
    <TBODY>
      <TR>
        <TD bgColor=#bfbbcb width=1><IMG src="images/Orther/pixel.gif" 
    width=1></TD>
        <TD width="619" vAlign=top bgcolor="#555555">&nbsp;
            <table border="0" cellpadding="0" cellspacing="0" width="605">
              <tr>
                <td width="603"><p align="center"><font size=2 color=red> </font> </td>
              </tr>
            </table>
            <form action=dangky.asp  method=POST name="form2" id="form2">
              <p align="left">
              <table width="604" height="235" align="center" cellspacing="0" bgcolor="#555555">
                <tr bgcolor="#990000">
                  <td colspan="2" style="font-family: Arial; font-size: 10pt; background-color: #E4EEF8; border: 1px solid #8EB4DD" width="666" height="18"><p align="left"><b><font face="Arial" color=#264d9d size="2">Qu&yacute; kh&aacute;ch h&atilde;y nh&#7853;p &#273;&#7847;y &#273;&#7911; c&aacute;c th&ocirc;ng tin sau. </font></b></p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 height="25" align="justify"></td>
                  <td width="666" height="25"></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 height="23" align="right"><p align="right"><font size="2" face="Arial"><b><span class="style1">H&#7885; v&agrave; t&ecirc;n&nbsp;</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp;&nbsp;<br>
                                    </b></font></p></td>
                  <td width="666" height="23"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="text" name="Tenkhach" width=160 size="20" >
                      <br>
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 height="24" align="right"><p align="right"><font size="2" face="Arial"><b><span class="style2">&#272;&#7883;a ch&#7881;&nbsp;</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp;&nbsp;<br>
                                    </b></font></p></td>
                  <td width="666" height="24"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="text" name="Diachi" width=160 size="20" >
                      <br>
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 height="25" align="right"><p align="right"><font size="2" face="Arial"><b><span class="style1">&#272;i&#7879;n tho&#7841;i&nbsp;&nbsp;</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp; </b></font></p></td>
                  <td width="666" height="25"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="text" name="Dienthoai" width=160 size="20" >
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 height="25" align="right" valign="top"><p align="right"><font size="2" face="Arial"><b><span class="style1">Email</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp;&nbsp;&nbsp;<br>
                                    </b></font></p></td>
                  <td width="666" height="25"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="text" name="Email" width=160 size="20" >
                      <br>
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 colspan="2" align="right"><p align="left"><b></b></p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width=666 height="25" align="right"><p align="right"><font size="2" face="Arial"><b><span class="style1">T&ecirc;n truy nh&#7853;p</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp;&nbsp;&nbsp;<br>
                                    </b></font></p></td>
                  <td width="666" height="25"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="text" name="Username" width=160 size="20" >
                      <br>
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width="666" height="25" align="right"><p align="right"><font size="2" face="Arial"><b><span class="style1">M&#7853;t kh&#7849;u</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp;&nbsp;&nbsp;<br>
                                    </b></font></p></td>
                  <td width="666" height="25"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="password" name="Matkhau" width=160 size="20">
                      <br>
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width="666" height="25" align="right"><p align="right"><font size="2" face="Arial"><b><span class="style1">G&otilde; l&#7841;i m&#7853;t kh&#7849;u</span></b></font><font size="2" face="Arial" color="#264D9D"><b>&nbsp;&nbsp;&nbsp;&nbsp;<br>
                                    </b></font></p></td>
                  <td width="666" height="25"><p align="left">
                      <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="Password" name="Golaimatkhau" width=160 size="20">
                      <br>
                  </p></td>
                </tr>
                <tr bgcolor="#555555">
                  <td width="666" height="27"><p align="left"></td>
                  <td width="666" height="27"><p align="left"> <br>
                          <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="submit" value="&#272;&#7891;ng &yacute;" onMouseDown="checknull();CyJS_Utils_IsEmailValid(document.form2.Email.value);checkdienthoai()">
                          <input style="font-family: Arial; font-size: 10pt; border: 1px solid #8EB4DD; background-color: #E4EEF8" type="reset" value="L&agrave;m l&#7841;i">
                  </p></td>
                </tr>
              </table>
            </form>
            <p align="center">                        
            <p><BR>
            </TD>
        <TD bgColor=#bfbbcb width=1><IMG src="images/Orther/pixel.gif" 
    width=1></TD>
      </TR>
    </TBODY>
  </TABLE></td>
</tr>
</tbody></table>
</td>
<td background="images/table-right-shadow2.gif" bgcolor="#cccccc" height="965" valign="top" width="8"><img src="images/table-topright-corner-shadow2.gif" border="0" height="9" width="8"></td>
</tr>
<tr>
<td colspan="1" background="images/table-bot-shadow2.gif" bgcolor="#cccccc" height="9">
<table border="0" cellpadding="0" cellspacing="0"><tbody><tr><td width="8"><img src="images/table-botleft-corner-shadow2.gif" border="0" height="9" width="8"></td><td><img src="images/blank.gif" border="0" height="9" width="400"></td></tr></tbody></table>
</td>
<td colspan="1" bgcolor="#cccccc" height="9">
<img src="images/table-botright-corner-shadow2.gif" border="0" height="9" width="8"></td>
</tr>
</tbody></table>
<br>
<table align="center" border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>
  <td class="notification">&nbsp;</td>
</tr>
</tbody></table>
</td>
<td colspan="1" bgcolor="#cccccc" valign="top"><p><font color="#cccccc">.</font></p>
  <p>&nbsp;</p>
  <p>&nbsp;</p></td>
</tr>

<tr>
<td align="right" bgcolor="#333333" height="31" valign="top">
<table align="left" border="0" cellpadding="0" cellspacing="0" width="115"><tbody><tr><td align="right"><img src="images/screw.gif" height="21" width="21"></td></tr></tbody></table><img src="images/angle-grey-white-lefthalf2.gif" height="31" width="29"></td>
<td height="31" valign="top">
<img src="images/angle-grey-white-righthalf2.gif" height="31" width="10"></td>
<td height="31" valign="top">



<table align="center" border="0" cellpadding="0" cellspacing="0" width="100%">
<tbody><tr>

<td bgcolor="#333333" height="31" width="100%">

<table border="0" cellpadding="0" cellspacing="0" width="100%"><tbody><tr><td valign="top"><img src="images/footer-emboss-left8.gif" height="31" width="35"></td><td background="images/footer-emboss6.gif" valign="bottom"><img src="images/screw.gif" height="21" width="21"></td>
      <td align="center" background="images/footer-emboss6.gif" valign="bottom" width="100%">&nbsp;</td>
      <td background="images/footer-emboss6.gif" valign="bottom"><img src="images/screw.gif" height="21" width="21"></td><td valign="top"><img src="images/footer-emboss-right9.gif" height="31" width="34"></td></tr></tbody></table>
</td>
</tr>
</tbody></table>
</td>
<td colspan="1" height="31" valign="top"><font color="#cccccc">.</font></td>
</tr>
</tbody></table>
</body></html>